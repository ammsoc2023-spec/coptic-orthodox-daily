/* Service worker: precaches the whole app (all days, Agpeya) for offline use and keeps it up to date automatically. Day icons (img/icons/) are cached on demand and warmed in the background into a separate cache. */
const CACHE='cod-836e7ba001';
const ICONS='cod-icons-v1';
const HASHES={"./": "276eb34d72", ".git/COMMIT_EDITMSG": "2a16f6e2b4", ".git/FETCH_HEAD": "c6d42b7dd1", ".git/HEAD": "28d25bf82a", ".git/ORIG_HEAD": "7339470fc1", ".git/config": "ae4b6cd071", ".git/description": "85ab6c163d", ".git/hooks/applypatch-msg.sample": "0223497a0b", ".git/hooks/commit-msg.sample": "1f74d5e929", ".git/hooks/fsmonitor-watchman.sample": "e0549964e9", ".git/hooks/post-update.sample": "81765af2da", ".git/hooks/pre-applypatch.sample": "e15c5b469e", ".git/hooks/pre-commit.sample": "57185b7b9f", ".git/hooks/pre-merge-commit.sample": "d3825a7033", ".git/hooks/pre-push.sample": "ecce9c7e04", ".git/hooks/pre-rebase.sample": "4febce8677", ".git/hooks/pre-receive.sample": "a4c3d2b9c7", ".git/hooks/prepare-commit-msg.sample": "e9ddcaa418", ".git/hooks/push-to-checkout.sample": "a53d074179", ".git/hooks/sendemail-validate.sample": "44ebfc923d", ".git/hooks/update.sample": "8d5f2fa83e", ".git/index": "4d097082c6", ".git/info/exclude": "6671fe83b7", ".git/logs/HEAD": "97f0cade6e", ".git/logs/refs/heads/main": "97f0cade6e", ".git/logs/refs/remotes/origin/HEAD": "38ad2a2727", ".git/logs/refs/remotes/origin/main": "bfcf723aa3", ".git/objects/02/dc1cab2ec2c5501f78ea2a44723a68ac6a4a72": "ae928a4b62", ".git/objects/06/38520d05c018c0d3bc2efef581dd171dc68653": "f10fb0ac95", ".git/objects/08/387297cf0e9cf6d99d4fa1862a515a3cedf1a1": "fae4d35c85", ".git/objects/0d/540c08cc5c7a134c250b5ed5e5f1a518362c79": "12a874b312", ".git/objects/11/558daa49588c39e92c3157b3883ed1f70ce8ca": "cc1ce5a291", ".git/objects/16/092ad5a189a93bc33bff6105bca2944be69414": "94582b67b1", ".git/objects/17/463d05bc5847b2d1bd2a94e151d4b3c31a43d6": "e6cbdc59a8", ".git/objects/1b/81cdacf03ce7818ccc54883af1879a61456e4a": "864c484c3e", ".git/objects/24/b3adb74b1be29bb32d86c126b961e0cd729413": "6b6c2bcae7", ".git/objects/24/d294e5dfa2f41929f03cbf643edf2652ad952d": "b322584fbc", ".git/objects/25/b4a74103387b35795168663f3c847a61691725": "696eaab58a", ".git/objects/38/42f28e2759a00e001b9ea5c3ef618edcc2a431": "fd1a571c7c", ".git/objects/3e/603a8d6a3a5b92c389c7323673b31b3a9d6e1d": "8466e6da97", ".git/objects/3e/ee4c9f8d5f7ec4c20f118ac639812a5e8c2f66": "d0f3423d39", ".git/objects/41/bae342ca7216f07a1c079efd7731b1bc149d48": "4ed7c6cb9f", ".git/objects/42/c28dca2869b5da6ed0481d85898a09c8c3fcd9": "7f046daba5", ".git/objects/47/638b17805a0c711fa99134c53f34605e80b2ea": "8a6ba2584b", ".git/objects/54/70eb1921b96f4ee43eeaa4450077a73fcdb053": "123e23f21c", ".git/objects/5d/9c9040ee5757065727daad2e7bef722b8947ca": "3558ecdd98", ".git/objects/61/38d13e6c67b8a2cef8a439e27f73eeb442e2f6": "38140d86a6", ".git/objects/65/3f2592baa6696752f0a89e15a43bbb590e6e61": "714c679fd9", ".git/objects/6e/26d6c3c321d1c1795892672757e48af84dd156": "4b6bd0d66e", ".git/objects/70/39f789e49eb933667c7363f358f52f793f1b03": "91c45875c2", ".git/objects/70/bb80974d53e2d0176a9522b79cd7f3af37cde7": "66468220f0", ".git/objects/70/dfd130baff0320ddaed7f642a3c2aed23ffbd4": "a69678590e", ".git/objects/71/d4f81a5aa4b8e36b54c57b5022649c19bc355d": "a5506f32dd", ".git/objects/75/04e681bdd0b725ac5265e95144325caf0f9826": "59d1417064", ".git/objects/79/7bd5e6af4825e40889baff7e20bb9138c2bb96": "b53ce627e0", ".git/objects/79/95a87c9b4cf64184f7857e2ac586ec55466337": "91824afdb1", ".git/objects/7a/61cb03709d8992141cb8008c3434ce675a1de1": "7e5eca945d", ".git/objects/7f/2c5bedde9c5df3456067bd24157ee0d636ab97": "6f7366857d", ".git/objects/7f/c07b0046773c145b2b4ebfbb1ed5cfee52f2eb": "b1f780de42", ".git/objects/83/0fffb05d9e139d2b3e0127d35c057b3faf7ed5": "484f7e7641", ".git/objects/84/2692b312a5c67bae319d5aa3b96e98a21e30c1": "d6f050c598", ".git/objects/88/7dc8525bfa7042e13c1d01b4865403f862f6eb": "352c303f04", ".git/objects/91/5725b94bccd66092d5a0a8fab2a17d804ed4e3": "85454d9785", ".git/objects/98/377682b8a690972b9130a624d431593ac493d9": "d8115423c7", ".git/objects/9c/5b2a20c2b31ddadf8fa11c6677a2306ad15961": "3fb32236fc", ".git/objects/9f/16f430691eb81d2df09fc2ca8b7760950cf5b4": "f363d2b6f6", ".git/objects/a1/46ad2d36d59021757ba77a3e088ca85f1d08ea": "3745a581df", ".git/objects/a2/401e147dc90c09277f866d1969ecd7fb2e385c": "b2b346bf16", ".git/objects/a3/63ecb8d00a4b76709791b54e7cda57b5b2c9db": "71deb48c66", ".git/objects/a8/db881cfedb23539265276f276c68677c12b64c": "f060771e42", ".git/objects/b0/0c9a0aa5948f11797caf63b30fc43d20680afa": "bada5677ff", ".git/objects/b3/65260eaafb58751b1b1c58e8e482aac6159b8e": "247d775db1", ".git/objects/b7/0385597639cfe17c56b2bc1681c0a4a82e9509": "9910ef1d06", ".git/objects/bf/54cbac29da217ff35e700e55d8437a63b5fbfe": "848bb5ad86", ".git/objects/c1/c4854e9f8863c8fe4595f99d1605bc57316e4c": "7ac59f5ecc", ".git/objects/c2/c24707222eea4b5c6051829bb4228ed54681c8": "8af9d1b3bc", ".git/objects/c5/f29739e5dd24fd9d27bb0816fd94e546f35f38": "99773ee3c5", ".git/objects/c6/7b85d8f17c2f142bb1d325885cfc5a07ae0ffd": "df46d9cf8b", ".git/objects/c6/8e8d3e30c15764961597d652c12663810fbea3": "222674dab2", ".git/objects/cd/679ac01f6507be7653dc06b4414d1a8550b451": "3d952dd950", ".git/objects/cf/29f94f20c2951c9c3106e201857b4daec5475c": "e474f5f5bb", ".git/objects/d4/efe37d29a35f550a69f06eaacc42c5fcf8fcce": "2f2ef68a0c", ".git/objects/d7/9f8beb8c2bc86626c314d16bea989356fecb78": "3c93786211", ".git/objects/d7/da9b9eabf2038e092c2b6e6b511536abdd18fd": "8bd042bba0", ".git/objects/de/616f3e8f3984666539dadc9464dd8aea206ac6": "a3460e31ca", ".git/objects/e3/2680ca17b12aeae92980cb49e9349c712adf52": "e864f18b42", ".git/objects/e4/8c997800781e59180eaf08fbe4bc4e91be2295": "b9e103ea49", ".git/objects/e4/f77fdb52cff2c7d19dd305d2ac29c3c7b733aa": "533332f608", ".git/objects/e8/76a45eb3ab846fa0f1ca4a924b3e5293761281": "ce43dbb85f", ".git/objects/ee/69a288c35fc227c9da66a62566b97447170d69": "d81ad26c98", ".git/objects/f1/03d4231e926b359e34234784bd59d6ecd53945": "d17e6f9394", ".git/objects/f2/b6834c64caa75166e1e7bfbe7a5f5ce2851ff9": "f676f56e4c", ".git/objects/f2/b929900ee0023b27384be913cdab3193b3c535": "2260428626", ".git/objects/f2/d673ac224751b6c3770f021effc6a214797d88": "dcc9f9c788", ".git/objects/f3/668dd502393a3445b49b6ddbb2313f0aa1ea58": "b21063bcb2", ".git/objects/f3/8da8f4a33765ab54cd7a3c05d66ed6fcdc8765": "84ff54d370", ".git/objects/f4/285f3c41716d98443326e2cdbe3793e95c9c3f": "e6941ba520", ".git/objects/f6/0b5a583d89f09721d49c22bd89f5770e97f927": "07d5e4eb81", ".git/objects/f6/82df1b9c56ea253e148115a69a2b54883da9df": "1fce076c6f", ".git/objects/f8/15e4a661b9b84ef4a1394169a44c5805db5ef3": "dc48e1e277", ".git/objects/f8/7b9f360366fc5cf2f301c93a322d1cd0300f41": "d73611d833", ".git/objects/fa/9445eb6f02ff0c8ac9e70e9bc5f7a45d583f8c": "87beef62cc", ".git/objects/fb/5d35f9e96bfa503e01ca0f73878d694602c858": "9c7c787901", ".git/objects/ff/c76cbdc1cf1c41885a274e26b4a9ed1fff0b3c": "9baa90a805", ".git/objects/pack/pack-93af7477fee50edf744d04bcf59779d06a9ad6f0.idx": "ce2f3db37a", ".git/objects/pack/pack-93af7477fee50edf744d04bcf59779d06a9ad6f0.pack": "2ac598d573", ".git/objects/pack/pack-93af7477fee50edf744d04bcf59779d06a9ad6f0.rev": "9f6ce46300", ".git/packed-refs": "da236d797f", ".git/refs/heads/main": "cbc7c10b27", ".git/refs/remotes/origin/HEAD": "2bb6a24aa0", ".git/refs/remotes/origin/main": "cbc7c10b27", ".nojekyll": "e3b0c44298", "README.md": "bfcb5099ce", "app.css": "71017123b5", "app.js": "eaeb1d6d77", "data/2026-11.json": "8ec534a390", "data/2026-12.json": "a32d786c7a", "data/2027-01.json": "d7bcc09310", "data/2027-02.json": "e119ca7ecb", "data/2027-03.json": "8566adba44", "data/2027-04.json": "1a74f7621d", "data/2027-05.json": "01f4c9a6ae", "data/2027-06.json": "8f226adfab", "data/2027-07.json": "da6a6ea9d9", "data/2027-08.json": "9acee254fa", "data/2027-09.json": "8e6b0fb173", "data/2027-10.json": "a45271d0b5", "data/2027-11.json": "13fb16e3f6", "data/2027-12.json": "1452248744", "data/about.json": "1488725ea8", "data/icons.json": "560ea1b745", "data/index.json": "88b6bc125b", "data/months.json": "f40c8790fc", "data/prayers.json": "7b8c82e0ca", "fonts/NotoSansCoptic-Regular.ttf": "e70bd535d7", "icons/apple-touch-icon-180.png": "a69115bf72", "icons/favicon-32.png": "cc29ef69aa", "icons/icon-192.png": "e7cb8eebb8", "icons/icon-512.png": "427e39c813", "icons/icon-maskable-512.png": "bd78899db5", "index.html": "276eb34d72", "manifest.webmanifest": "0498e6e73d"};
const IMGS=["img/icons/abraham-51ef97fd.webp", "img/icons/andrew-9117bc9d.webp", "img/icons/annunciation-57fb94be.webp", "img/icons/ascension-21b25a9a.webp", "img/icons/athanasius-ba4cb50a.webp", "img/icons/basil-7463f26f.webp", "img/icons/blind-baadd37e.webp", "img/icons/blind2-90aceaf0.webp", "img/icons/bridegroom-76c33089.webp", "img/icons/c_abraam_zaraa-fa863454.webp", "img/icons/c_anthony-dbedf24d.webp", "img/icons/c_archangel2-acc17d60.webp", "img/icons/c_barbara-36edc65a.webp", "img/icons/c_christ-75f99909.webp", "img/icons/c_christ2-1607953f.webp", "img/icons/c_christ3-845d3076.webp", "img/icons/c_cross-82a64a4a.webp", "img/icons/c_crucifixion-c140e576.webp", "img/icons/c_damian-8d1c89e9.webp", "img/icons/c_dioscorus-4bc7b48c.webp", "img/icons/c_dormition-e8b7bd72.webp", "img/icons/c_feeding-5cf94bfd.webp", "img/icons/c_flight-c030b1a3.webp", "img/icons/c_george-111eaab9.webp", "img/icons/c_john_baptist-e165819d.webp", "img/icons/c_john_short-5bde3664.webp", "img/icons/c_macarius-3465f193.webp", "img/icons/c_mark-7105cd3d.webp", "img/icons/c_mercurius-6dba8f39.webp", "img/icons/c_mercurius2-0fef01f8.webp", "img/icons/c_michael-35971ba5.webp", "img/icons/c_nayrouz-09c3a3a2.webp", "img/icons/c_onuphrius-630dca82.webp", "img/icons/c_pachomius-388e749b.webp", "img/icons/c_paul_anthony-08b74e47.webp", "img/icons/c_raphael-4f153132.webp", "img/icons/c_resurrection-6de2a54f.webp", "img/icons/c_severus-37cf82d8.webp", "img/icons/c_shenouda-42ca3320.webp", "img/icons/c_takla-57f945c9.webp", "img/icons/c_theophany-4657046c.webp", "img/icons/c_theotokos-b7f931d4.webp", "img/icons/c_theotokos2-ff2526d2.webp", "img/icons/calling2-368dcac8.webp", "img/icons/cana2-206a63c2.webp", "img/icons/chrysostom-63e05a24.webp", "img/icons/circumcision-68589f3f.webp", "img/icons/cleansing-142bfebc.webp", "img/icons/constantine_helen-17904091.webp", "img/icons/cosmas_damian-7469a7fb.webp", "img/icons/councils-1b3a9b0c.webp", "img/icons/cyril_alex-57d087f5.webp", "img/icons/cyril_jer-67fdccab.webp", "img/icons/daniel-42497a71.webp", "img/icons/elisha-ccb01d57.webp", "img/icons/emmaus2-4ce839f6.webp", "img/icons/entry_theotokos-0f8bb956.webp", "img/icons/ephraim-acc1e060.webp", "img/icons/epiphanius-5d39be56.webp", "img/icons/euphemia-22f0cb82.webp", "img/icons/eustathius-66837815.webp", "img/icons/ezekiel-46934db8.webp", "img/icons/forty-bd59cd07.webp", "img/icons/gabriel-5b696203.webp", "img/icons/gregory_illum-74dfbc6b.webp", "img/icons/gregory_nyssa-79e39462.webp", "img/icons/gregory_theol-2f580b81.webp", "img/icons/ignatius-f1dc6dff.webp", "img/icons/innocents-c03f2258.webp", "img/icons/isaiah-aced1d23.webp", "img/icons/james_br-9ad41ef0.webp", "img/icons/jeremiah-0c9eab72.webp", "img/icons/joachim_anna-effdcc0d.webp", "img/icons/job2-8a5b1db9.webp", "img/icons/john_beheading-68c322e6.webp", "img/icons/john_nativity-339bde69.webp", "img/icons/john_theol-9e13fd46.webp", "img/icons/jonah-387be4cc.webp", "img/icons/jude-f8d62206.webp", "img/icons/lamentation-9ff75b1d.webp", "img/icons/lazarus-c67d0ec4.webp", "img/icons/longinus-36de62c2.webp", "img/icons/luke-b12f8fe3.webp", "img/icons/magdalene-71d2eed0.webp", "img/icons/marina-18194685.webp", "img/icons/mary_egypt-19f3c9d8.webp", "img/icons/meeting-c7f10f4c.webp", "img/icons/menas-bd01fc1b.webp", "img/icons/micah-6c471515.webp", "img/icons/moses-e4f76b96.webp", "img/icons/moses_eth-fa57d8af.webp", "img/icons/nahum-b7204a5e.webp", "img/icons/nain-9c8c7891.webp", "img/icons/nativity-034b894c.webp", "img/icons/nativity2-5f2ad4d4.webp", "img/icons/nicholas-c57bd5d5.webp", "img/icons/palm-2f9eb668.webp", "img/icons/panteleimon-db34c6fb.webp", "img/icons/paralytic-4cf0243b.webp", "img/icons/pelagia-13903b6b.webp", "img/icons/pentecost-93cdb98d.webp", "img/icons/peter_paul-610ce4c8.webp", "img/icons/philip-fed50533.webp", "img/icons/poemen-35368fc7.webp", "img/icons/polycarp-7c0cde35.webp", "img/icons/samaritan_woman-fab0aa12.webp", "img/icons/samuel-cd799bf8.webp", "img/icons/sergius_bacchus-fe72ca50.webp", "img/icons/seven_sleepers-a20ad1e1.webp", "img/icons/simeon_stylite-986d54f6.webp", "img/icons/simon-93e5bdb6.webp", "img/icons/stephen-521c0079.webp", "img/icons/supper-9a7223e8.webp", "img/icons/temptation-a7b2ec56.webp", "img/icons/thecla-f23ba4d2.webp", "img/icons/theodore_strat-a8706a6b.webp", "img/icons/thomas-5057f8c0.webp", "img/icons/thomas_ap-d373265c.webp", "img/icons/timothy-b2578300.webp", "img/icons/transfiguration-aa0ddb73.webp", "img/icons/withered-accaa03e.webp"];
/* ---- auto-update core (shared by all three apps; generated by mksw — do not edit sw.js by hand) ----
   - A new deploy changes this file (CACHE/HASHES), so the browser installs the new worker on its next check.
   - install: precache every file, re-using unchanged files from the previous version's cache (per-file hash),
     fetching changed ones straight from the network (bypassing the HTTP cache) and verifying their hash;
     then skipWaiting() so the new version takes over at once.
   - activate: delete old version caches, clients.claim(); the page reloads itself on 'controllerchange'.
   - fetch: the page, app.js, app.css, manifest -> network first (3.5 s), cached copy when offline;
     version.json -> network only (no-store); data/fonts/icons -> cache first (versioned, immutable per deploy). */
const PREFIX=CACHE.slice(0,CACHE.lastIndexOf('-')+1);
const SHELL=new Set(['./','index.html','app.js','app.css','manifest.webmanifest']);
const scopeURL=p=>new URL(p,self.registration.scope).href;
const relOf=u=>{const s=self.registration.scope; return u.startsWith(s)?(u.slice(s.length).split(/[?#]/)[0]||'./'):null};
async function sha10(buf){const d=await crypto.subtle.digest('SHA-256',buf);return [...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,10)}
async function oldEntry(p,want){
  for(const k of await caches.keys()){
    if(k===CACHE||!k.startsWith(PREFIX)) continue;
    const c=await caches.open(k), m=await c.match(scopeURL('__hashes__'));
    if(!m) continue; let h; try{h=await m.json()}catch(e){continue}
    if(h[p]===want){const r=await c.match(scopeURL(p)); if(r) return r}
  }
  return null;
}
async function precache(){
  const c=await caches.open(CACHE);
  let have={}; try{const m=await c.match(scopeURL('__hashes__')); if(m) have=await m.json()}catch(e){}
  const todo=Object.keys(HASHES); let i=0;
  async function one(){
    while(i<todo.length){
      const p=todo[i++], want=HASHES[p];
      if(have[p]===want&&await c.match(scopeURL(p))) continue;
      let r=await oldEntry(p,want);
      if(!r){
        let ok=false;
        for(let a=0;a<3&&!ok;a++){
          if(a) await new Promise(res=>setTimeout(res,1500*a));
          r=await fetch(new Request(scopeURL(p),{cache:'reload'}));
          if(!r.ok) throw new Error('precache '+p+' '+r.status);
          const b=await r.clone().arrayBuffer(); ok=(await sha10(b))===want;   // the CDN may still be rolling out the deploy
        }
        if(!ok) throw new Error('precache '+p+': content does not match this version yet');
      }
      await c.put(scopeURL(p),r);
    }
  }
  await Promise.all([one(),one(),one(),one()]);
  await c.put(scopeURL('__hashes__'),new Response(JSON.stringify(HASHES),{headers:{'Content-Type':'application/json'}}));
}
let warming=null;
function warm(){
  if(warming) return warming;
  warming=caches.open(ICONS).then(async c=>{
    const want=new Set(IMGS.map(u=>scopeURL(u)));
    for(const req of await c.keys()) if(!want.has(req.url)) await c.delete(req);
    for(const u of IMGS){ if(!(await c.match(scopeURL(u)))){ try{ const r=await fetch(u); if(r.ok) await c.put(scopeURL(u),r) }catch(e){ break } } }
  }).finally(()=>{warming=null});
  return warming;
}
self.addEventListener('install',e=>{e.waitUntil(precache().then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE&&k!==ICONS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{
  if(e.data==='warm-icons') e.waitUntil(warm());
  else if(e.data==='skip-waiting') self.skipWaiting();
  else if(e.data==='version'&&e.ports&&e.ports[0]) e.ports[0].postMessage(CACHE);
});
const BLANK='<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>';
function fromCache(r,rel){return caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||(rel?c.match(scopeURL(rel)):null)))}
function networkFirst(r,rel){
  return new Promise(resolve=>{
    let done=false; const fall=()=>fromCache(r,rel).then(m=>{ if(m&&!done){done=true;resolve(m)} return m });
    const t=setTimeout(fall,3500);
    fetch(r.mode==='navigate'?scopeURL(rel):r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{
      clearTimeout(t);
      if(res.ok){ if(!done){done=true;resolve(res)} }
      else fall().then(m=>{ if(!done){done=true;resolve(m||res)} });
    }).catch(()=>{ clearTimeout(t); fall().then(m=>{ if(!done){done=true;resolve(m||Response.error())} }) });
  });
}
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  let rel=relOf(r.url); if(rel===null) return;
  if(r.mode==='navigate') rel='index.html';
  if(rel==='version.json'){ e.respondWith(fetch(r.url,{cache:'no-store'}).catch(()=>new Response('{}',{headers:{'Content-Type':'application/json'}}))); return }
  if(rel==='sw.js') return;
  if(SHELL.has(rel)){ e.respondWith(networkFirst(r,rel==='./'?'index.html':rel)); return }
  const isImg=rel.startsWith('img/icons/');
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok&&isImg){const cp=res.clone();caches.open(ICONS).then(c=>c.put(r,cp))} return res;
  }).catch(()=>r.mode==='navigate'?fromCache(r,'index.html'):isImg?new Response(BLANK,{headers:{'Content-Type':'image/svg+xml'}}):Response.error())));
});
