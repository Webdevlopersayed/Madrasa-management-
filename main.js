const { app, BrowserWindow, session } = require('electron');
const path = require('path');

function createWindow() {
  // Google-এর iframe-বাধা সরানো হচ্ছে, যাতে স্ক্রিপ্ট না বদলেই চলে
  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    const h = details.responseHeaders;
    Object.keys(h).forEach((k) => {
      const key = k.toLowerCase();
      if (key === 'x-frame-options' || key === 'content-security-policy') {
        delete h[k];
      }
    });
    callback({ responseHeaders: h });
  });

  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    autoHideMenuBar: true
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
