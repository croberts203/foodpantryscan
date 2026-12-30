import { execFileSync as x } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const sh = (...a) => { try { return x('adb', a, { maxBuffer: 5e7 }).toString(); } catch (e) { return 'ERR ' + e.message; } };
const zz = s => new Promise(r => setTimeout(r, s * 1000));
const shot = n => { try { writeFileSync(`out/${n}.png`, x('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 5e7 })); } catch { console.log('shot failed', n); } };
const top = () => (sh('shell', 'dumpsys activity activities').match(/topResumedActivity=.*|ResumedActivity:.*/) || [''])[0].trim();

async function cdp(pkg) {
  for (let i = 0; i < 20; i++) {
    const pid = sh('shell', 'pidof', pkg).trim();
    if (pid && !/ERR/.test(pid)) {
      sh('forward', 'tcp:9222', 'localabstract:webview_devtools_remote_' + pid);
      try {
        const l = await (await fetch('http://127.0.0.1:9222/json')).json();
        const p = l.find(t => t.type === 'page');
        if (p) {
          const ws = new WebSocket(p.webSocketDebuggerUrl);
          await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
          let n = 0; const m = new Map();
          ws.onmessage = e => { const d = JSON.parse(e.data); m.get(d.id)?.(d); };
          const js = s => new Promise(r => {
            const id = ++n, t = setTimeout(() => r('timeout'), 20000);
            m.set(id, d => { clearTimeout(t); r(d.result?.result?.value ?? d.result?.exceptionDetails?.exception?.description ?? JSON.stringify(d.result)); });
            ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: s, awaitPromise: true, returnByValue: true, userGesture: true } }));
          });
          return { js, close: () => ws.close() };
        }
      } catch {}
    }
    await zz(2);
  }
  return null;
}

const A = [['pantry', 'com.foodpantryscan.app', '#recipes'], ['rock', 'com.rockandfossilfinder.app', '#identify'], ['bible', 'com.biblestruth.app', '#/read/Genesis/1']];
sh('logcat', '-c');
for (const [f, p, h] of A) {
  console.log('\n=====', f);
  console.log(sh('install', '-r', '-g', `app/build/outputs/apk/${f}/debug/app-${f}-debug.apk`).trim());
  const start = () => sh('shell', 'am', 'start', '-W', '-n', p + '/com.cdrstudios.shell.MainActivity');
  const back = async () => { sh('shell', 'input', 'keyevent', '4'); await zz(2); };
  console.log(start().match(/TotalTime.*/)?.[0]);
  await zz(15); shot(f + '-1-start');
  let c = await cdp(p);
  if (!c) { console.log('NO PAGE'); continue; }
  const t = async (n, s) => console.log(n.padEnd(26), await c.js(s));
  await t('url/title', 'location.href+" | "+document.title');
  await t('flags', 'JSON.stringify([sessionStorage.store_app,sessionStorage.play_app,navigator.standalone])');
  await t('serviceWorker', 'Promise.race([navigator.serviceWorker.ready.then(r=>r.active?.state),new Promise(r=>setTimeout(()=>r("none"),9000))])');
  await t('fits width', 'document.documentElement.scrollWidth+"/"+innerWidth');
  await t('install button hidden', '(e=>e?String(e.hidden||getComputedStyle(e).display=="none"):"none on page")(document.getElementById("inst"))');
  await t('amazon tags in page', '[...document.querySelectorAll("a[href*=amazon]")].filter(a=>/tag=/.test(a.href)).length');
  if (f !== 'bible') await t('camera', 'navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}}).then(s=>{const v=s.getVideoTracks()[0].getSettings();s.getTracks().forEach(t=>t.stop());return v.width+"x"+v.height}).catch(e=>e.name+": "+e.message)');
  if (f === 'rock') {
    sh('emu', 'geo', 'fix', '-81.45', '30.29');
    await t('location', 'new Promise(r=>navigator.geolocation.getCurrentPosition(p=>r("got a position"),e=>r("ERR "+e.message),{timeout:15000,enableHighAccuracy:true}))');
    await t('kids links showing', '[...document.querySelectorAll("a[href*=\'kids/\']")].filter(a=>a.offsetParent).length');
  }
  await t('speech voices', 'new Promise(r=>setTimeout(()=>r(speechSynthesis.getVoices().length+" voices "+[...new Set(speechSynthesis.getVoices().map(v=>v.lang.slice(0,2)))].join()),3000))');
  await t('speech speaks', 'new Promise(r=>{const u=new SpeechSynthesisUtterance("In the beginning"),l=[];u.lang="en-US";u.onstart=()=>l.push("start");u.onend=()=>r(l+",end");u.onerror=()=>r(l+",error");speechSynthesis.speak(u);setTimeout(()=>r(l+",no end"),15000)})');
  await t('mic buttons', 'document.querySelectorAll("button.mic").length');
  await t('copy', 'navigator.clipboard.writeText("hello").then(()=>"ok")');
  await t('save file', '(()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["{}"],{type:"application/json"}));a.download="test-backup.json";a.click();return "clicked"})()');
  await zz(4); console.log('  ->', top()); shot(f + '-2-save'); await back();
  await t('share', 'navigator.share({title:"T",url:"/x"}).then(()=>"ok")');
  await zz(3); console.log('  ->', top()); await back();
  await t('print', 'print(),"ok"');
  await zz(4); console.log('  ->', top()); await back();
  if (f !== 'bible') {
    await t('photo picker', '(()=>{const i=document.querySelector("input[type=file][accept^=image]");i.click();return i.outerHTML.slice(0,90)})()');
    await zz(4); console.log('  ->', top()); shot(f + '-3-photo'); await back();
  }
  console.log('  before link ->', top());
  await t('outside link', '(()=>{const a=document.createElement("a");a.href="https://www.usda.gov/";a.target="_blank";document.body.append(a);a.click();a.remove();return "clicked"})()');
  await zz(4); console.log('  ->', top()); start(); await zz(3);
  await t('still on our page', 'location.href');
  await t('go to', `location.hash="${h}",location.href`);
  await zz(6); shot(f + '-4-page'); await back(); await zz(1);
  await t('after back', 'location.href'); console.log('  ->', top());
  c.close();
  // Offline: reopen from the saved copy, then a first run with nothing saved.
  sh('shell', 'cmd', 'connectivity', 'airplane-mode', 'enable'); await zz(4);
  sh('shell', 'am', 'force-stop', p); start(); await zz(10); shot(f + '-5-offline');
  c = await cdp(p);
  if (c) { console.log('offline reopen'.padEnd(26), await c.js('location.href+" | "+document.body.innerText.slice(0,80).replace(/\\s+/g," ")')); c.close(); }
  sh('shell', 'pm', 'clear', p); start(); await zz(8); shot(f + '-6-firstrun-offline');
  sh('shell', 'cmd', 'connectivity', 'airplane-mode', 'disable'); await zz(12);
  c = await cdp(p);
  if (c) { await c.js('CDRNative.retry(),1'); c.close(); await zz(12); c = await cdp(p); console.log('after try again'.padEnd(26), await c?.js('location.href')); c?.close(); }
  sh('shell', 'am', 'force-stop', p);
}
const log = sh('logcat', '-d');
console.log('\ncrashes:', (log.match(/FATAL EXCEPTION[\s\S]{0,900}/g) || []).filter(s => /biblestruth|foodpantry|rockandfossil/.test(s)).join('\n---\n') || 'none');
console.log((log.match(/.*chromium.*(biblestruth|foodpantry|rockandfossil).*/g) || []).filter(l => /Error|refused|blocked/i.test(l)).slice(0, 25).map(l => l.slice(0, 300)).join('\n'));
