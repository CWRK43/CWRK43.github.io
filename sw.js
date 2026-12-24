'use strict';
/* CWRK43 Tools site service worker. Only own caches (prefix
   "cwrk43site-") are ever deleted, so sibling tools keep offline copies. */
const CACHE = 'cwrk43site-v3';
const SHELL = ['./','index.html','styles.css','app.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cwrk43site-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  /* Root scope also covers sibling tools: only handle this site's own
     shell paths, never /docshield/ etc. */
  const own=new Set(['/','/index.html','/styles.css','/app.js','/sw.js','/manifest.webmanifest','/icon.svg','/icon-192.png','/icon-512.png','/icon-180.png']);
  if(!own.has(url.pathname))return;
  e.respondWith(fetch(req).then(res=>{
    if(res.status===200){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{});}
    return res;
  }).catch(()=>caches.match(req,{ignoreSearch:true}).then(hit=>{
    if(hit)return hit;
    if(req.mode==='navigate')return caches.match('index.html');
    throw new Error('Offline and not cached: '+url.pathname);
  })));
});
