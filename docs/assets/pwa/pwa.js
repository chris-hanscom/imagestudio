'use strict';
// Optional OS integration; the core application remains independent of the PWA.
(() => {
  if (/^#local-launch=/.test(location.hash)) return;
  if (!window.isSecureContext || !/^https?:$/.test(location.protocol)) return;
  const button = document.getElementById('installPwa');
  let promptEvent = null;
  const hideInstall = () => { promptEvent = null; button.classList.add('hidden'); };
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    promptEvent = event;
    button.classList.remove('hidden');
  });
  window.addEventListener('appinstalled', hideInstall);
  button.addEventListener('click', async () => {
    const event = promptEvent;
    hideInstall();
    if (!event) return;
    try { await event.prompt(); await event.userChoice; }
    catch { toast('Use your browser menu to install Image Studio.'); }
  });
  if (!window.launchQueue || typeof window.launchQueue.setConsumer !== 'function') return;
  let pending = Promise.resolve();
  window.launchQueue.setConsumer(params => {
    if (!params.files?.length) return;
    pending = pending.then(async () => {
      const files = [];
      let failed = 0;
      for (const handle of params.files) {
        try {
          const file = await handle.getFile();
          if (supported.test(file.name)) files.push(file); else failed++;
        } catch { failed++; }
      }
      if (!files.length) { toast('No supported images could be opened from this launch.'); return; }
      // A browser that reuses a window must not silently discard edits or a dialog.
      if (modalActive354()) {
        toast('Close the current editor or dialog, then open the files again from File Explorer.');
        return;
      }
      await routeFiles354(files);
      if (failed) toast(`${failed} file(s) could not be opened.`);
    }).catch(() => toast('Could not open the launched files. Try opening them inside Image Studio.'));
    return pending;
  });
})();
