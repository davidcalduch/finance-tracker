const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    backgroundColor: '#111827',
    webPreferences: {
      nodeIntegration: true
    }
  });

  win.loadURL('http://localhost:4200');
}

app.whenReady().then(() => {
  createWindow();
});