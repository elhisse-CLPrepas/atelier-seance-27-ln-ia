import { spawn } from 'node:child_process';
import { mkdtemp, readFile, writeFile, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

// Contrôle d'un navigateur sans fenêtre, isolé dans un profil temporaire.
// Aucun paquet externe et aucune modification des pages sources.
const root = process.cwd();
const out = resolve(root, 'demonstration-pitch-s27/controle-phase3-2026-12-28');
const backup = resolve(root, 'demonstration-pitch-s27/secours-p07-2026-12-28');
const profile = await mkdtemp(join(tmpdir(), 's27-rendu-cdp-'));
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--no-first-run', '--no-default-browser-check',
  '--disable-background-networking', '--remote-debugging-address=127.0.0.1',
  '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'
], { windowsHide: true, stdio: 'ignore' });
const pause = ms => new Promise(r => setTimeout(r, ms));
let socket;
try {
  let port;
  for (let n = 0; n < 120; n++) {
    try { port = Number((await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0]); break; }
    catch { await pause(250); }
  }
  if (!port) throw new Error('Port temporaire de Chrome indisponible.');
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const tab = tabs.find(t => t.type === 'page');
  if (!tab) throw new Error('Page temporaire absente.');
  socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((ok, fail) => { socket.addEventListener('open', ok, { once: true }); socket.addEventListener('error', fail, { once: true }); });
  let nextId = 0;
  const pending = new Map();
  let requests = [];
  let runtimeErrors = [];
  socket.addEventListener('message', event => {
    const data = JSON.parse(event.data);
    if (data.id && pending.has(data.id)) {
      const p = pending.get(data.id); pending.delete(data.id); clearTimeout(p.timer);
      if (data.error) p.fail(new Error(data.error.message)); else p.ok(data.result);
    }
    if (data.method === 'Network.requestWillBeSent') requests.push(data.params.request.url);
    if (data.method === 'Runtime.exceptionThrown') runtimeErrors.push(data.params.exceptionDetails.text);
  });
  const call = (method, params = {}) => new Promise((ok, fail) => {
    const id = ++nextId;
    const timer = setTimeout(() => { pending.delete(id); fail(new Error(`Délai dépassé : ${method}`)); }, 15000);
    pending.set(id, { ok, fail, timer });
    socket.send(JSON.stringify({ id, method, params }));
  });
  await call('Page.enable'); await call('Runtime.enable'); await call('Network.enable');
  await call('Network.setBlockedURLs', { urls: ['https://*'] });
  await call('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  const cases = [
    { name: 'secours-correction-cdp', url: pathToFileURL(join(backup, 'index.html')).href, section: 'correction', offline: true },
    { name: 's25-livrables-cdp', url: 'http://127.0.0.1:8273/production-s25/index.html', section: 'livrables', offline: false }
  ];
  const results = [];
  for (const test of cases) {
    requests = []; runtimeErrors = [];
    await call('Network.emulateNetworkConditions', { offline: test.offline, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    await call('Page.navigate', { url: test.url });
    let ready = false;
    for (let n = 0; n < 100; n++) {
      const res = await call('Runtime.evaluate', { expression: `document.readyState === 'complete' && Boolean(document.getElementById(${JSON.stringify(test.section)}))`, returnByValue: true });
      if (res.result?.value) { ready = true; break; }
      await pause(100);
    }
    if (!ready) throw new Error(`Section indisponible : ${test.name}`);
    await call('Runtime.evaluate', { expression: `document.getElementById(${JSON.stringify(test.section)}).scrollIntoView({behavior:'instant',block:'start'})` });
    await pause(700);
    const res = await call('Runtime.evaluate', { expression: `(() => { const s=document.getElementById(${JSON.stringify(test.section)}); return { titre:document.title, h1:document.querySelectorAll('h1').length, section:s.id, section_y:s.getBoundingClientRect().top, scroll_y:scrollY, texte_visible:s.innerText.slice(0,1000), fond:getComputedStyle(document.body).backgroundColor, texte:getComputedStyle(document.body).color }; })()`, returnByValue: true });
    const shot = await call('Page.captureScreenshot', { format: 'png', fromSurface: true, captureBeyondViewport: false });
    await writeFile(join(out, `${test.name}.png`), Buffer.from(shot.data, 'base64'), { flag: 'wx' });
    const externes = requests.filter(url => /^https?:/.test(url) && !url.startsWith('http://127.0.0.1:8273/')).map(url => new URL(url).origin);
    const result = { nom: test.name, controle: res.result.value, reseau_hors_ligne: test.offline,
      ressources_demandees: requests.length, origines_externes: [...new Set(externes)], erreurs_javascript: runtimeErrors };
    results.push(result);
    console.log(JSON.stringify({ nom: test.name, section_y: result.controle.section_y, requetes_externes: externes.length, erreurs_javascript: runtimeErrors.length }));
  }
  await writeFile(join(out, 'rendu-cdp.json'), JSON.stringify(results, null, 2) + '\n', { flag: 'wx' });
  await call('Browser.close');
} finally {
  if (socket) socket.close();
  if (chrome.exitCode === null) chrome.kill();
}
