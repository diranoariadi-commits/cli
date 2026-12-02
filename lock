function applyLockScreen(tabId) {
  chrome.scripting.executeScript({
    target: { tabId: tabId },
    func: () => {
      if (document.getElementById('chrome-tab-locker-overlay')) return;

      const overlay = document.createElement('div');
      overlay.id = 'chrome-tab-locker-overlay';
      overlay.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
        background: #121212; color: #ffffff; z-index: 2147483647;
        display: flex; flex-direction: column; align-items: center;
        justify-content: center; font-family: sans-serif;
      `;

      overlay.innerHTML = `
        <div style="background: #1e1e1e; padding: 30px; border-radius: 12px; text-align: center; box-shadow: 0 4px 20px rgba(0,0,0,0.5);">
          <h2 style="margin-top: 0;">🔒 Tab Terkunci</h2>
          <p style="color: #aaa; font-size: 14px;">Masukkan PIN untuk membuka kembali halaman ini</p>
          <input type="password" id="unlock-pin-input" placeholder="PIN..." style="padding: 10px; border-radius: 6px; border: 1px solid #444; background: #2c2c2c; color: white; margin-bottom: 12px; width: 200px; text-align: center; font-size: 16px;" /><br>
          <button id="unlock-pin-btn" style="padding: 10px 24px; border-radius: 6px; border: none; background: #1a73e8; color: white; font-weight: bold; cursor: pointer;">Buka Kunci</button>
          <p id="unlock-error" style="color: #ff5252; font-size: 13px; margin-top: 10px; display: none;">PIN Salah!</p>
        </div>
      `;

      document.body.appendChild(overlay);
      document.body.style.overflow = 'hidden';

      const checkPin = () => {
        const inputVal = document.getElementById('unlock-pin-input').value;
        chrome.runtime.sendMessage({ action: 'verifyPin', pin: inputVal }, (response) => {
          if (response && response.success) {
            overlay.remove();
            document.body.style.overflow = '';
          } else {
            document.getElementById('unlock-error').style.display = 'block';
          }
        });
      };

      document.getElementById('unlock-pin-btn').addEventListener('click', checkPin);
      document.getElementById('unlock-pin-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkPin();
      });
    }
  });
}

// Dengarkan pesan dari popup atau overlay
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === 'lockTab') {
    applyLockScreen(msg.tabId);
  } else if (msg.action === 'verifyPin') {
    const tabId = sender.tab.id;
    chrome.storage.session.get([`locked_${tabId}`], (res) => {
      if (res[`locked_${tabId}`] === msg.pin) {
        chrome.storage.session.remove([`locked_${tabId}`]);
        sendResponse({ success: true });
      } else {
        sendResponse({ success: false });
      }
    });
    return true; // Menjaga saluran pesan tetap terbuka untuk async response
  }
});

// Kunci ulang otomatis jika halaman di-reload/refresh saat masih terkunci
chrome.tabs.onUpdated.addListener((tabId, changeInfo) => {
  if (changeInfo.status === 'complete') {
    chrome.storage.session.get([`locked_${tabId}`], (res) => {
      if (res[`locked_${tabId}`]) {
        applyLockScreen(tabId);
      }
    });
  }
});
