const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true
  });
  win.loadURL('https://script.google.com/macros/s/AKfycbx22CWM-YTW3rou8aqr6HhVNK2w3_kYeaNmrct5I4l9IphImDnqTTY4MlsAWlCbavCMJA/exec');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
