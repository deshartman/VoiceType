import React, { useState, useEffect, useCallback } from 'react';
import {
  MicrophoneButton,
  StatusIndicator,
  Settings as SettingsComponent,
  TranscriptionView,
  useSpeechRecognition,
} from '@voicetype/shared';
import {
  Settings,
  LLMProviderFactory,
  TextProcessor,
  LLMProvider,
} from '@voicetype/core';
import './App.css';

type AppStatus = 'idle' | 'listening' | 'processing' | 'error';

declare global {
  interface Window {
    electronAPI: {
      getSettings: () => Promise<Settings>;
      saveSettings: (settings: Settings) => Promise<boolean>;
      typeText: (text: string) => Promise<boolean>;
      checkPermissions: () => Promise<boolean>;
      requestPermissions: () => Promise<boolean>;
      updateHotkeys: (hotkeys: {
        startStop: string;
        cancel: string;
      }) => Promise<boolean>;
      onHotkeyTriggered: (callback: (action: string) => void) => void;
      onPermissionsRequired: (callback: () => void) => void;
    };
  }
}

function App() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [status, setStatus] = useState<AppStatus>('idle');
  const [statusMessage, setStatusMessage] = useState<string>();
  const [llmProvider, setLLMProvider] = useState<LLMProvider>();
  const [processor, setProcessor] = useState<TextProcessor>();
  const [finalText, setFinalText] = useState('');
  const [hasPermissions, setHasPermissions] = useState(true);

  const speech = useSpeechRecognition(
    settings
      ? {
          language: settings.speech.language,
          continuous: settings.speech.continuous,
          interimResults: settings.speech.interimResults,
        }
      : undefined
  );

  useEffect(() => {
    window.electronAPI.getSettings().then(setSettings);

    window.electronAPI.checkPermissions().then(setHasPermissions);

    window.electronAPI.onHotkeyTriggered((action) => {
      if (action === 'start-stop') {
        handleMicrophoneClick();
      }
    });

    window.electronAPI.onPermissionsRequired(() => {
      setHasPermissions(false);
    });
  }, []);

  useEffect(() => {
    if (!settings) return;

    try {
      const provider = LLMProviderFactory.createProvider({
        type: settings.llm.provider,
        region: settings.llm.claudeConfig?.region,
        apiKey: settings.llm.openaiConfig?.apiKey,
        model:
          settings.llm.claudeConfig?.model ||
          settings.llm.openaiConfig?.model,
      });

      setLLMProvider(provider);

      const textProcessor = new TextProcessor(provider, {
        enableTranscriptionCleanup:
          settings.processing.enableTranscriptionCleanup,
        enableCommandProcessing: settings.processing.enableCommandProcessing,
        autoCapitalize: settings.processing.autoCapitalize,
        autoPunctuation: settings.processing.autoPunctuation,
      });

      setProcessor(textProcessor);
    } catch (error) {
      console.error('Failed to initialize LLM provider:', error);
      setStatusMessage('LLM provider not configured. Check settings.');
    }
  }, [settings]);

  useEffect(() => {
    if (speech.isListening) {
      setStatus('listening');
      setStatusMessage(undefined);
    } else if (status === 'listening') {
      setStatus('idle');
    }
  }, [speech.isListening]);

  useEffect(() => {
    if (speech.error) {
      setStatus('error');
      setStatusMessage(speech.error.message);
    }
  }, [speech.error]);

  const handleMicrophoneClick = useCallback(async () => {
    if (!hasPermissions) {
      const granted = await window.electronAPI.requestPermissions();
      setHasPermissions(granted);
      if (!granted) {
        setStatus('error');
        setStatusMessage('Microphone permission denied');
        return;
      }
    }

    if (speech.isListening) {
      speech.stop();
    } else {
      speech.reset();
      setFinalText('');
      await speech.start();
    }
  }, [speech, hasPermissions]);

  const processTranscript = useCallback(
    async (transcript: string) => {
      if (!processor || !transcript.trim()) return;

      setStatus('processing');

      try {
        const result = await processor.processTranscript(transcript);

        if (result.errors.length > 0) {
          console.error('Processing errors:', result.errors);
        }

        setFinalText(result.text);

        await window.electronAPI.typeText(result.text);

        setStatus('idle');
      } catch (error) {
        console.error('Failed to process transcript:', error);
        setStatus('error');
        setStatusMessage('Failed to process transcript');
      }
    },
    [processor]
  );

  useEffect(() => {
    if (speech.transcript && !speech.isListening) {
      processTranscript(speech.transcript);
    }
  }, [speech.transcript, speech.isListening, processTranscript]);

  const handleSaveSettings = useCallback(async (newSettings: Settings) => {
    setSettings(newSettings);
    await window.electronAPI.saveSettings(newSettings);

    if (newSettings.hotkeys) {
      await window.electronAPI.updateHotkeys(newSettings.hotkeys);
    }
  }, []);

  if (!settings) {
    return <div className="app loading">Loading...</div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>VoiceType</h1>
        <button
          className="settings-button"
          onClick={() => setShowSettings(true)}
        >
          ⚙️
        </button>
      </header>

      <main className="app-main">
        <div className="control-section">
          <MicrophoneButton
            isListening={speech.isListening}
            isAvailable={speech.isAvailable && hasPermissions}
            onClick={handleMicrophoneClick}
            disabled={status === 'processing'}
          />

          <StatusIndicator
            status={status}
            message={statusMessage}
            transcript={finalText}
            interimTranscript={speech.interimTranscript}
          />
        </div>

        {settings.ui.showTranscript && (
          <div className="transcript-section">
            <TranscriptionView
              transcript={finalText}
              interimTranscript={speech.interimTranscript}
              confidence={speech.confidence}
              showConfidence={settings.ui.showConfidence}
            />
          </div>
        )}

        {!hasPermissions && (
          <div className="permissions-warning">
            <p>
              Microphone permission required. Click the button above to grant
              permission.
            </p>
          </div>
        )}

        {settings.hotkeys && (
          <div className="hotkey-info">
            <p>
              Press <kbd>{settings.hotkeys.startStop}</kbd> to start/stop
            </p>
          </div>
        )}
      </main>

      {showSettings && (
        <div className="modal-overlay">
          <SettingsComponent
            settings={settings}
            onSave={handleSaveSettings}
            onClose={() => setShowSettings(false)}
          />
        </div>
      )}
    </div>
  );
}

export default App;
