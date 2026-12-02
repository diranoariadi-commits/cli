document.getElementById('lockBtn').addEventListener('click', async () => {
  const pin = document.getElementById('pin').value;
  if (!pin) {
    alert('Masukkan PIN terlebih dahulu!');
    return;
  }

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  // Simpan status terkunci dan PIN untuk tab ini
  await chrome.storage.session.set({ [`locked_${tab.id}`]: pin });
  
  // Kirim perintah ke background untuk mengunci layar
  chrome.runtime.sendMessage({ action: 'lockTab', tabId: tab.id });
  window.close();
});
