const { app, BrowserWindow, dialog, shell } = require('electron');
const path = require('path');

const APP_TITLE = 'মদিনাতুল উলুম';   // এখানে আপনার পছন্দের নাম দিন
const PARTITION = 'persist:madrasa'; // persist: থাকলে লগইন সেভ থাকে

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    title: APP_TITLE,
    icon: path.join(__dirname, 'icon.ico'),
    autoHideMenuBar: true,
    backgroundColor: '#0a1060',
    show: false,
    webPreferences: {
      partition: PARTITION,
      webviewTag: false
    }
  });

  win.setTitle(APP_TITLE);
  win.webContents.on('page-title-updated', (e) => e.preventDefault());

  // জানালা তৈরি হলেই দেখাও (সাদা পর্দা এড়াতে)
  win.once('ready-to-show', () => {
    win.maximize();
    win.show();
  });

  win.loadFile(path.join(__dirname, 'index.html'));

  // নতুন উইন্ডো/লিংক ব্রাউজারে খুলবে
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // ডাউনলোড: সেভ করার জায়গা জিজ্ঞেস করবে
  const ses = win.webContents.session;
  ses.on('will-download', (event, item) => {
    const defaultPath = path.join(app.getPath('downloads'), item.getFilename());
    item.setSavePath(defaultPath);
    item.once('done', (e, state) => {
      if (state === 'completed') {
        dialog.showMessageBox(win, {
          type: 'info',
          message: 'ডাউনলোড সম্পন্ন',
          detail: defaultPath,
          buttons: ['ফোল্ডার খুলুন', 'ঠিক আছে']
        }).then((r) => {
          if (r.response === 0) shell.showItemInFolder(defaultPath);
        });
      } else {
        dialog.showErrorBox('ডাউনলোড ব্যর্থ', 'আবার চেষ্টা করুন।');
      }
    });
  });

  // Google-এর iframe-বাধা সরানো
  ses.webRequest.onHeadersReceived((details, callback) => {
    const h = details.responseHeaders;
    Object.keys(h).forEach((k) => {
      const key = k.toLowerCase();
      if (key === 'x-frame-options' || key === 'content-security-policy') {
        delete h[k];
      }
    });
    callback({ responseHeaders: h });
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
