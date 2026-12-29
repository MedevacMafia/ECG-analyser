'use strict';
(() => {
  const status = document.getElementById('pwaStatus');
  const installButton = document.getElementById('pwaInstall');
  const help = document.getElementById('pwaHelp');
  const check = document.getElementById('pwaCheck');
  const update = document.getElementById('pwaUpdate');
  let deferredPrompt = null;
  let registration = null;
  let checking = false;
  const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function refreshInstallUI() {
    installButton.hidden = !deferredPrompt || isStandalone();
    help.hidden = isStandalone();
  }
  function setState(text, good = false) {
    status.textContent = text;
    status.dataset.ready = good ? 'true' : 'false';
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredPrompt = event;
    refreshInstallUI();
  });
  installButton.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    const prompt = deferredPrompt;
    deferredPrompt = null;
    refreshInstallUI();
    try { await prompt.prompt(); await prompt.userChoice; } catch (_) {}
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    refreshInstallUI();
  });
  refreshInstallUI();

  function askWorker(worker, type) {
    return new Promise(resolve => {
      if (!worker) { resolve({ready:false}); return; }
      const channel = new MessageChannel();
      const timer = setTimeout(() => {
        channel.port1.close();
        resolve({ready:false});
      }, 15000);
      channel.port1.onmessage = event => {
        clearTimeout(timer); channel.port1.close();
        resolve(event.data || { ready:false });
      };
      try { worker.postMessage({ type }, [channel.port2]); }
      catch (_) { clearTimeout(timer); channel.port1.close(); resolve({ready:false}); }
    });
  }

  async function verify(allowRepair = false) {
    if (checking) return;
    checking = true;
    check.disabled = true;
    try {
      const worker = navigator.serviceWorker.controller;
      if (!worker) {
        setState('Offline files not yet ready. Keep this page open online, then check again.');
        return;
      }
      let result = await askWorker(worker, 'ECG_CACHE_STATUS');
      if (!result.ready && allowRepair && navigator.onLine) {
        setState('Restoring offline application files…');
        result = await askWorker(worker, 'ECG_CACHE_REPAIR');
      }
      if (result.ready) {
        setState('Offline app files ready · test in airplane mode before use.', true);
      } else {
        setState('Offline files not ready · reconnect and check again.');
      }
    } finally {
      checking = false; check.disabled = false;
    }
  }

  check.addEventListener('click', () => verify(true));
  function announceWaiting(reg) {
    update.hidden = !reg.waiting || !navigator.serviceWorker.controller;
  }
  if (!('serviceWorker' in navigator) || !window.isSecureContext || !['https:', 'http:'].includes(location.protocol)) {
    setState('Local file mode · open the GitHub Pages HTTPS address to install.');
    check.hidden = true;
    refreshInstallUI();
    return;
  }
  setState('Preparing offline application files…');
  navigator.serviceWorker.addEventListener('controllerchange', () => verify(false));
  window.addEventListener('online', () => verify(true));
  window.addEventListener('offline', () => verify(false));
  navigator.serviceWorker.register('./service-worker.js', { scope:'./', updateViaCache:'none' }).then(reg => {
    registration = reg;
    announceWaiting(reg);
    reg.addEventListener('updatefound', () => {
      const worker = reg.installing;
      if (worker) worker.addEventListener('statechange', () => {
        announceWaiting(reg);
        if (worker.state === 'redundant') verify(false);
      });
    });
    navigator.serviceWorker.ready.then(() => verify(true));
    if (navigator.serviceWorker.controller) verify(true);
  }).catch(() => setState('Offline preparation failed · check the HTTPS deployment and reload.'));
})();
