import { systemPreferences } from 'electron';

export async function checkPermissions(): Promise<boolean> {
  if (process.platform === 'darwin') {
    const status = systemPreferences.getMediaAccessStatus('microphone');
    return status === 'granted';
  }

  return true;
}

export async function requestPermissions(): Promise<boolean> {
  if (process.platform === 'darwin') {
    try {
      const granted = await systemPreferences.askForMediaAccess('microphone');
      return granted;
    } catch (error) {
      console.error('Failed to request microphone permission:', error);
      return false;
    }
  }

  return true;
}
