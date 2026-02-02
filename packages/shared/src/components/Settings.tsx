import { useState } from 'react';
import { Settings as SettingsType, LLMProviderType } from '@voicetype/core';

export interface SettingsProps {
  settings: SettingsType;
  onSave: (settings: SettingsType) => void;
  onClose: () => void;
}

export function Settings({ settings, onSave, onClose }: SettingsProps) {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleSave = () => {
    onSave(localSettings);
    onClose();
  };

  return (
    <div className="settings-modal">
      <div className="settings-header">
        <h2>Settings</h2>
        <button onClick={onClose} className="close-button">
          ×
        </button>
      </div>

      <div className="settings-content">
        <section className="settings-section">
          <h3>LLM Provider</h3>
          <select
            value={localSettings.llm.provider}
            onChange={(e) =>
              setLocalSettings({
                ...localSettings,
                llm: {
                  ...localSettings.llm,
                  provider: e.target.value as LLMProviderType,
                },
              })
            }
          >
            <option value="claude">Claude (Bedrock)</option>
            <option value="openai">OpenAI</option>
          </select>

          {localSettings.llm.provider === 'claude' && (
            <div className="settings-subsection">
              <label>
                AWS Region
                <input
                  type="text"
                  value={localSettings.llm.claudeConfig?.region || 'us-east-1'}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      llm: {
                        ...localSettings.llm,
                        claudeConfig: {
                          ...localSettings.llm.claudeConfig,
                          region: e.target.value,
                        },
                      },
                    })
                  }
                />
              </label>
              <label>
                Model (optional)
                <input
                  type="text"
                  placeholder="anthropic.claude-3-5-sonnet-20241022-v2:0"
                  value={localSettings.llm.claudeConfig?.model || ''}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      llm: {
                        ...localSettings.llm,
                        claudeConfig: {
                          ...localSettings.llm.claudeConfig,
                          region:
                            localSettings.llm.claudeConfig?.region ||
                            'us-east-1',
                          model: e.target.value,
                        },
                      },
                    })
                  }
                />
              </label>
            </div>
          )}

          {localSettings.llm.provider === 'openai' && (
            <div className="settings-subsection">
              <label>
                API Key
                <input
                  type="password"
                  value={localSettings.llm.openaiConfig?.apiKey || ''}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      llm: {
                        ...localSettings.llm,
                        openaiConfig: {
                          ...localSettings.llm.openaiConfig,
                          apiKey: e.target.value,
                        },
                      },
                    })
                  }
                />
              </label>
              <label>
                Model (optional)
                <input
                  type="text"
                  placeholder="gpt-4-turbo-preview"
                  value={localSettings.llm.openaiConfig?.model || ''}
                  onChange={(e) =>
                    setLocalSettings({
                      ...localSettings,
                      llm: {
                        ...localSettings.llm,
                        openaiConfig: {
                          ...localSettings.llm.openaiConfig,
                          model: e.target.value,
                        },
                      },
                    })
                  }
                />
              </label>
            </div>
          )}
        </section>

        <section className="settings-section">
          <h3>Speech Recognition</h3>
          <label>
            Language
            <select
              value={localSettings.speech.language}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  speech: { ...localSettings.speech, language: e.target.value },
                })
              }
            >
              <option value="en-US">English (US)</option>
              <option value="en-GB">English (UK)</option>
              <option value="es-ES">Spanish</option>
              <option value="fr-FR">French</option>
              <option value="de-DE">German</option>
            </select>
          </label>
        </section>

        <section className="settings-section">
          <h3>Processing</h3>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={localSettings.processing.enableTranscriptionCleanup}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  processing: {
                    ...localSettings.processing,
                    enableTranscriptionCleanup: e.target.checked,
                  },
                })
              }
            />
            Enable transcription cleanup
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={localSettings.processing.enableCommandProcessing}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  processing: {
                    ...localSettings.processing,
                    enableCommandProcessing: e.target.checked,
                  },
                })
              }
            />
            Enable voice commands
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={localSettings.processing.autoCapitalize}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  processing: {
                    ...localSettings.processing,
                    autoCapitalize: e.target.checked,
                  },
                })
              }
            />
            Auto-capitalize
          </label>
        </section>

        <section className="settings-section">
          <h3>User Interface</h3>
          <label>
            Theme
            <select
              value={localSettings.ui.theme}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  ui: {
                    ...localSettings.ui,
                    theme: e.target.value as 'light' | 'dark' | 'system',
                  },
                })
              }
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={localSettings.ui.showTranscript}
              onChange={(e) =>
                setLocalSettings({
                  ...localSettings,
                  ui: { ...localSettings.ui, showTranscript: e.target.checked },
                })
              }
            />
            Show transcript
          </label>
        </section>
      </div>

      <div className="settings-footer">
        <button onClick={onClose} className="button-secondary">
          Cancel
        </button>
        <button onClick={handleSave} className="button-primary">
          Save
        </button>
      </div>
    </div>
  );
}
