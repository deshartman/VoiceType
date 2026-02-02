import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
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
import { WebStorage } from './storage';
import './App.css';

type AppStatus = 'idle' | 'listening' | 'processing' | 'error';

function App() {
  const [settings, setSettings] = useState<Settings>(() =>
    WebStorage.loadSettings()
  );
  const [showSettings, setShowSettings] = useState(false);
  const [status, setStatus] = useState<AppStatus>('idle');
  const [statusMessage, setStatusMessage] = useState<string>();
  const [llmProvider, setLLMProvider] = useState<LLMProvider>();
  const [processor, setProcessor] = useState<TextProcessor>();
  const [finalText, setFinalText] = useState('');

  const speechConfig = useMemo(
    () => ({
      language: settings.speech.language,
      continuous: settings.speech.continuous,
      interimResults: settings.speech.interimResults,
    }),
    [
      settings.speech.language,
      settings.speech.continuous,
      settings.speech.interimResults,
    ]
  );

  const speech = useSpeechRecognition(speechConfig);

  useEffect(() => {
    console.log('Initializing LLM provider with settings:', settings.llm);
    try {
      const provider = LLMProviderFactory.createProvider({
        type: settings.llm.provider,
        region: settings.llm.claudeConfig?.region,
        apiKey: settings.llm.openaiConfig?.apiKey,
        model:
          settings.llm.claudeConfig?.model ||
          settings.llm.openaiConfig?.model,
      });

      console.log('Provider created:', provider);
      console.log('Provider isConfigured:', provider.isConfigured());

      if (!provider.isConfigured()) {
        console.warn('Provider created but not configured');
        setLLMProvider(undefined);
        setProcessor(undefined);
        setStatusMessage('LLM provider not configured. Check settings.');
        return;
      }

      setLLMProvider(provider);

      const textProcessor = new TextProcessor(provider, {
        enableTranscriptionCleanup:
          settings.processing.enableTranscriptionCleanup,
        enableCommandProcessing: settings.processing.enableCommandProcessing,
        autoCapitalize: settings.processing.autoCapitalize,
        autoPunctuation: settings.processing.autoPunctuation,
      });

      setProcessor(textProcessor);
      setStatusMessage(undefined); // Clear any previous error
      console.log('LLM provider initialized successfully');
    } catch (error) {
      console.error('Failed to initialize LLM provider:', error);
      setLLMProvider(undefined);
      setProcessor(undefined);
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
      console.error('Speech recognition error:', speech.error);
      setStatus('error');
      setStatusMessage(speech.error.message);
    }
  }, [speech.error]);

  useEffect(() => {
    console.log('Speech state changed:', {
      transcript: speech.transcript,
      interimTranscript: speech.interimTranscript,
      isListening: speech.isListening,
      isAvailable: speech.isAvailable,
      confidence: speech.confidence,
    });
  }, [
    speech.transcript,
    speech.interimTranscript,
    speech.isListening,
    speech.isAvailable,
    speech.confidence,
  ]);

  const handleMicrophoneClick = useCallback(async () => {
    console.log('Microphone clicked. Current state:', {
      isListening: speech.isListening,
      isAvailable: speech.isAvailable,
      error: speech.error,
    });

    if (speech.isListening) {
      console.log('Stopping speech recognition');
      speech.stop();
    } else {
      console.log('Starting speech recognition');
      // Reset the speech transcript (not finalText!) for new recording session
      speech.reset();
      try {
        await speech.start();
        console.log('Speech recognition started successfully');
      } catch (error) {
        console.error('Failed to start speech recognition:', error);
      }
    }
  }, [speech]);

  const processTranscript = useCallback(
    async (newSpeech: string) => {
      console.log('=== processTranscript CALLED ===');
      console.log('newSpeech:', newSpeech);
      console.log('processor exists:', !!processor);
      console.log('llmProvider exists:', !!llmProvider);
      console.log('finalText:', finalText);

      if (!processor || !newSpeech.trim()) {
        console.log('Skipping - no processor or empty speech');
        return;
      }

      setStatus('processing');

      try {
        if (llmProvider) {
          // ALWAYS do smart transcription if LLM is available (handles self-corrections)
          console.log('[Smart Transcription] Processing speech:', newSpeech);
          const cleanedSpeech = await processor.processSmartTranscription(newSpeech);
          console.log('[Smart Transcription] Result:', cleanedSpeech);

          if (finalText && finalText.trim()) {
            // There's existing text - detect intent (edit vs add)
            console.log('[Intent Detection] Existing:', finalText, 'New:', cleanedSpeech);
            const intent = await processor.detectIntent(finalText, cleanedSpeech);
            console.log('[Intent Detection] Result:', intent);

            if (intent === 'EDIT_INSTRUCTION') {
              const edited = await processor.processContextualEdit(finalText, cleanedSpeech);
              console.log('[Edit Applied]:', edited);
              setFinalText(edited);
              setStatusMessage('✏️ Text edited');
            } else {
              const newText = `${finalText} ${cleanedSpeech}`;
              console.log('[Text Added]:', newText);
              setFinalText(newText);
              setStatusMessage('➕ Text added');
            }
          } else {
            // No existing text - just use cleaned transcript
            console.log('[First Recording] Setting text to:', cleanedSpeech);
            setFinalText(cleanedSpeech);
          }

          setStatus('idle');
          setTimeout(() => setStatusMessage(undefined), 2000);
        } else {
          // No LLM - just set/append raw transcript
          const newText = finalText ? `${finalText} ${newSpeech}` : newSpeech;
          console.log('No LLM, setting text to:', newText);
          setFinalText(newText);
          setStatus('idle');
        }
      } catch (error) {
        console.error('Failed to process transcript:', error);
        setStatus('error');
        setStatusMessage(
          error instanceof Error ? error.message : 'Failed to process transcript'
        );
      }
    },
    [processor, llmProvider, finalText]
  );

  // Track previous transcript to detect new finalized segments during recording
  const prevTranscriptRef = useRef('');

  useEffect(() => {
    // Detect finalized speech segments during recording
    // When transcript changes (non-empty) and we're still listening, a segment was finalized
    if (speech.isListening && speech.transcript && speech.transcript !== prevTranscriptRef.current) {
      console.log('[Real-time Processing] New segment finalized:', speech.transcript);
      console.log('[Real-time Processing] Previous transcript:', prevTranscriptRef.current);

      // Process this new segment
      processTranscript(speech.transcript);

      // Reset the speech recognizer for next segment
      speech.reset();

      // Update reference
      prevTranscriptRef.current = '';
    } else if (!speech.isListening) {
      // Recording stopped, reset reference
      prevTranscriptRef.current = '';
    }
  }, [speech.transcript, speech.isListening, processTranscript, speech]);

  const handleCopyToClipboard = useCallback(() => {
    const textToCopy = finalText || speech.transcript;
    if (textToCopy) {
      navigator.clipboard.writeText(textToCopy).then(
        () => {
          setStatusMessage('Copied to clipboard!');
          setTimeout(() => setStatusMessage(undefined), 2000);
        },
        (err) => {
          console.error('Failed to copy:', err);
          setStatusMessage('Failed to copy to clipboard');
        }
      );
    }
  }, [finalText, speech.transcript]);

  const handleSaveSettings = useCallback((newSettings: Settings) => {
    setSettings(newSettings);
    WebStorage.saveSettings(newSettings);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>VoiceType</h1>
        <button
          className="settings-button"
          onClick={() => setShowSettings(true)}
        >
          ⚙️ Settings
        </button>
      </header>

      <main className="app-main">
        <div className="control-section">
          <MicrophoneButton
            isListening={speech.isListening}
            isAvailable={speech.isAvailable}
            onClick={handleMicrophoneClick}
            disabled={status === 'processing'}
          />

          <StatusIndicator
            status={status}
            message={statusMessage}
            transcript={finalText || speech.transcript}
            interimTranscript={speech.interimTranscript}
          />
        </div>

        {llmProvider && (
          <div className="smart-hint">
            <p>
              🤖 <strong>Smart features enabled:</strong> Self-correct while speaking ("no wait, change that to...") or continue dictating naturally
            </p>
          </div>
        )}

        {!llmProvider && (
          <div className="info-hint">
            <p>
              ℹ️ Configure OpenAI in Settings to enable smart editing and self-correction
            </p>
          </div>
        )}

        {settings.ui.showTranscript && (
          <div className="transcript-section">
            <TranscriptionView
              transcript={finalText || speech.transcript}
              interimTranscript={speech.interimTranscript}
              confidence={speech.confidence}
              showConfidence={settings.ui.showConfidence}
            />

            {(finalText || speech.transcript) && (
              <button
                className="copy-button"
                onClick={handleCopyToClipboard}
              >
                📋 Copy to Clipboard
              </button>
            )}
          </div>
        )}

        <div className="info-section">
          <p className="info-text">
            VoiceType converts your speech to text using AI. Click the
            microphone to start, speak naturally, and use voice commands like
            "new paragraph" or "make this formal".
          </p>
        </div>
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
