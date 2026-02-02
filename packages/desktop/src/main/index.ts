import { app, BrowserWindow, ipcMain, Tray, Menu, nativeImage } from 'electron';
import path from 'path';
import { setupHotkeys } from './hotkeys.js';
import { setupKeyboardInjection } from './keyboard.js';
import { SettingsStore } from './store.js';
import { checkPermissions, requestPermissions } from './permissions.js';

let mainWindow: BrowserWindow | null = null;
let tray: Tray | null = null;
let settingsStore: SettingsStore;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    title: 'VoiceType',
    resizable: true,
    minimizable: true,
    maximizable: false,
    fullscreenable: false,
  });

  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.on('close', (event) => {
    if (!app.isQuitting) {
      event.preventDefault();
      mainWindow?.hide();
    }
  });
}

function createTray() {
  const icon = nativeImage.createEmpty();
  tray = new Tray(icon);

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Show VoiceType',
      click: () => {
        mainWindow?.show();
      },
    },
    { type: 'separator' },
    {
      label: 'Quit',
      click: () => {
        app.isQuitting = true;
        app.quit();
      },
    },
  ]);

  tray.setToolTip('VoiceType');
  tray.setContextMenu(contextMenu);

  tray.on('click', () => {
    mainWindow?.isVisible() ? mainWindow.hide() : mainWindow?.show();
  });
}

app.whenReady().then(async () => {
  settingsStore = new SettingsStore();

  createWindow();
  createTray();

  const hasPermissions = await checkPermissions();
  if (!hasPermissions) {
    mainWindow?.webContents.send('permissions-required');
  }

  setupKeyboardInjection();

  const settings = settingsStore.get();
  if (settings.hotkeys) {
    setupHotkeys(settings.hotkeys, () => {
      mainWindow?.webContents.send('hotkey-triggered', 'start-stop');
    });
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  app.isQuitting = true;
});

ipcMain.handle('get-settings', () => {
  return settingsStore.get();
});

ipcMain.handle('save-settings', (_event, settings) => {
  settingsStore.set(settings);
  return true;
});

ipcMain.handle('type-text', async (_event, text: string) => {
  const { typeText } = await import('./keyboard.js');
  await typeText(text);
  return true;
});

ipcMain.handle('check-permissions', async () => {
  return await checkPermissions();
});

ipcMain.handle('request-permissions', async () => {
  return await requestPermissions();
});

ipcMain.handle('update-hotkeys', (_event, hotkeys) => {
  setupHotkeys(hotkeys, () => {
    mainWindow?.webContents.send('hotkey-triggered', 'start-stop');
  });
  return true;
});
