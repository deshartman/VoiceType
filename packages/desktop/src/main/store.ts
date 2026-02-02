import ElectronStore from 'electron-store';
import { Settings, DEFAULT_SETTINGS, validateSettings } from '@voicetype/core';

export class SettingsStore {
  private store: ElectronStore;

  constructor() {
    this.store = new ElectronStore({
      name: 'voicetype-settings',
      defaults: DEFAULT_SETTINGS as Record<string, unknown>,
      encryptionKey: 'voicetype-encryption-key',
    });
  }

  get(): Settings {
    try {
      const data = this.store.store;
      return validateSettings(data);
    } catch (error) {
      console.error('Failed to load settings, using defaults:', error);
      return DEFAULT_SETTINGS;
    }
  }

  set(settings: Settings): void {
    try {
      const validated = validateSettings(settings);
      this.store.store = validated as Record<string, unknown>;
    } catch (error) {
      console.error('Failed to save settings:', error);
      throw error;
    }
  }

  reset(): void {
    this.store.clear();
  }
}
