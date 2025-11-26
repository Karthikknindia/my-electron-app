const { app, BrowserWindow, dialog } = require('electron');
const path = require('path');

// Dev if ELECTRON_DEV=true, otherwise prod
const isDev = process.env.ELECTRON_DEV === 'true';

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  if (isDev) {
    // DEV: needs ng serve on :4200
    mainWindow.loadURL('http://localhost:4200');
    mainWindow.webContents.openDevTools();
  } else {
    // PROD: load built Angular app
    const indexPath = path.join(
      __dirname,
      'dist',
      'my-electron-app',
      'browser',
      'index.html'
    );
    console.log('Loading file:', indexPath);
    mainWindow.loadFile(indexPath);

    mainWindow.webContents.on('did-fail-load', (e, code, desc, url) => {
      console.error('did-fail-load', code, desc, url);
      dialog.showErrorBox('Load error', `Could not load ${url}\n\n${code}: ${desc}`);
    });
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (!mainWindow) createWindow(); });
