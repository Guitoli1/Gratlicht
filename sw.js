/* Gratlicht: keeps the page itself available without a connection.
   Height data, summit names and forecasts of saved places are stored by the page (index.html). */
const CACHE='gratlicht-seite-11';
const OWN=['./','manifest.json','data/meta.json','data/sky.json','icons/icon-32.png','icons/icon-180.png','icons/icon-192.png'];
const LIB='https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.min.js';
const EXTRA='https://cdn.jsdelivr.net/npm/satellite.js@5.0.0/dist/satellite.min.js';        // orbit of the space station, the page works without it
const HOSTS=['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'];

self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(OWN);
  await c.put(LIB,await fetch(LIB,{mode:'cors',credentials:'omit'}));
  try{const r=await fetch(EXTRA,{mode:'cors',credentials:'omit'});if(r.ok) await c.put(EXTRA,r);}catch(_){}
  // the typeface: its stylesheet and the files named there; the page also works without it
  try{
    const html=await (await c.match('./')).text(), css=(html.match(/https:\/\/fonts\.googleapis\.com\/css2[^"']*/)||[''])[0].replace(/&amp;/g,'&');
    if(css){
      const r=await fetch(css,{mode:'cors',credentials:'omit'}), text=await r.clone().text(); await c.put(css,r);
      const latin=text.split('}').filter(b=>/U\+0000/.test(b)||!/unicode-range/.test(b)).join('}');
      for(const u of new Set(latin.match(/https:\/\/fonts\.gstatic\.com\/[^)'"]+/g)||[])) await c.put(u,await fetch(u,{mode:'cors',credentials:'omit'}));
    }
  }catch(_){}
  self.skipWaiting();
})()));

self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(k.startsWith('gratlicht-seite-')&&k!==CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

// own files: newest version from the net, the stored one after 3.5 seconds or without a connection
async function fresh(e,key){
  const c=await caches.open(CACHE), old=await c.match(key,{ignoreSearch:true});
  const net=fetch(e.request).then(r=>{
    if(r.ok&&!r.redirected&&r.status===200){const copy=r.clone();e.waitUntil(c.put(key,copy));return r;}
    return old||r;
  });
  if(!old) return net;
  return Promise.race([net.catch(()=>old),new Promise(q=>setTimeout(()=>q(old.clone()),3500))]);
}
// libraries and fonts have fixed addresses: stored once, used from then on
async function fixed(req){
  const c=await caches.open(CACHE), old=await c.match(req.url); if(old) return old;
  const r=await fetch(req); if(r.ok&&r.type!=='opaque') await c.put(req.url,r.clone()); return r;
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const u=new URL(e.request.url);
  if(u.origin===location.origin&&u.href.startsWith(self.registration.scope)) e.respondWith(fresh(e,e.request.mode==='navigate'?self.registration.scope:e.request.url));
  else if(HOSTS.includes(u.hostname)) e.respondWith(fixed(e.request));
});
