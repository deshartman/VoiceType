import { contextBridge, ipcRenderer } from 'electron';
import { Settings } from '@voicetype/core';

contextBridge.exposeInMainWorld('electronAPI', {
  getSettings: (): Promise<Settings> => ipcRenderer.invoke('get-settings'),

  saveSettings: (settings: Settings): Promise<boolean> =>
    ipcRenderer.invoke('save-settings', settings),

  typeText: (text: string): Promise<boolean> =>
    ipcRenderer.invoke('type-text', text),

  checkPermissions: (): Promise<boolean> =>
    ipcRenderer.invoke('check-permissions'),

  requestPermissions: (): Promise<boolean> =>
    ipcRenderer.invoke('request-permissions'),

  updateHotkeys: (hotkeys: { startStop: string; cancel: string }): Promise<boolean> =>
    ipcRenderer.invoke('update-hotkeys', hotkeys),

  onHotkeyTriggered: (callback: (action: string) => void) => {
    ipcRenderer.on('hotkey-triggered', (_event, action) => callback(action));
  },

  onPermissionsRequired: (callback: () => void) => {
    ipcRenderer.on('permissions-required', callback);
  },
});
