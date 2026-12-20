if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(error => {
    console.error('Service worker registration failed:', error);
  });
}

let deferredPrompt;
const installButton = document.getElementById('install');
const offlineDiv = document.getElementById('offline');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (installButton) {
    installButton.hidden = false;
  }
});

if (installButton) {
  installButton.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User response to the install prompt: ${outcome}`);
    deferredPrompt = null;
    if (installButton) {
      installButton.hidden = true;
    }
  });
}

const updateOnlineStatus = () => {
  if (offlineDiv) {
    offlineDiv.hidden = navigator.onLine;
  }
};

window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);
updateOnlineStatus();
