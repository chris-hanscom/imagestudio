'use strict';
// Only a temporary Windows loopback launch can activate this bridge.
(async () => {
  const match = /^#local-launch=([a-f0-9]{64})$/.exec(location.hash);
  if (location.protocol !== 'http:' || location.hostname !== '127.0.0.1' || !match) return;
  const token = match[1];
  history.replaceState(null, '', location.pathname + location.search);
  const get = async path => {
    const response = await fetch('/__launch/' + path, {headers:{'X-Image-Studio-Token':token},cache:'no-store',credentials:'omit',redirect:'error'});
    if (!response.ok) throw Error('Local file transfer failed');
    return response;
  };
  try {
    const list = await (await get('files')).json();
    if (!Array.isArray(list) || list.length > 20) throw Error('Invalid file list');
    const files = [];
    for (const entry of list) {
      if (!Number.isInteger(entry.id) || entry.id < 0 || entry.id >= 20 || !supported.test(entry.name)) continue;
      const blob = await (await get('file/' + entry.id)).blob();
      files.push(new File([blob],entry.name,{lastModified:entry.modified}));
    }
    if (!files.length) throw Error('No supported images received');
    await get('done');
    if (modalActive354()) throw Error('Close the current dialog and launch again');
    await routeFiles354(files);
  } catch (err) { toast('Local launch: ' + err.message + '. Open the image manually or try the shortcut again.'); }
})();
