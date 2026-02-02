import { globalShortcut } from 'electron';

let registeredHotkeys: string[] = [];

export function setupHotkeys(
  hotkeys: { startStop: string; cancel: string },
  callback: () => void
): void {
  unregisterAllHotkeys();

  try {
    const success = globalShortcut.register(hotkeys.startStop, callback);
    if (success) {
      registeredHotkeys.push(hotkeys.startStop);
      console.log('Registered hotkey:', hotkeys.startStop);
    } else {
      console.error('Failed to register hotkey:', hotkeys.startStop);
    }
  } catch (error) {
    console.error('Error registering hotkey:', error);
  }
}

export function unregisterAllHotkeys(): void {
  registeredHotkeys.forEach((hotkey) => {
    globalShortcut.unregister(hotkey);
  });
  registeredHotkeys = [];
}
