const CACHE='3p-lab-r6-de7cf3ca96cc-v2';
const ROOT=self.registration.scope;
const ASSETS=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const INDEX=new URL('index.html',ROOT).href;
const SHA256={
  "index.html": "de7cf3ca96ccaec38a4523b2a0bec213f5f9d0bef44747945badaffc8e54a0f4",
  "manifest.webmanifest": "8b5e3ac7bb9dba203eebd326873428dadb20ba85b795e4183d61a7b4aa0a504d",
  "icon-192.png": "f4a138bf40260096344124c4877ae1c9d95fbd0c28bba1b4beaf07a11776ac80",
  "icon-512.png": "b23b27e2aa5076d8b775a4feda9296a4198e2730863264a1a22e1933bd202c09"
};
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const entries=await Promise.all(ASSETS.map(async path=>{
  const url=new URL(path,ROOT).href;
  const response=await fetch(url,{cache:'reload'});
  if(!response.ok)throw Error('HTTP '+response.status+' '+path);
  const bytes=await response.clone().arrayBuffer();
  const digest=await crypto.subtle.digest('SHA-256',bytes);
  const hex=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('');
  if(hex!==SHA256[path])throw Error('SHA-256 '+path);
  return [url,response];
 }));
 const cache=await caches.open(CACHE);
 for(const [url,response] of entries)await cache.put(url,response);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await self.clients.claim();await caches.delete('3p-lab-r6-bf24837160ec-v1');})()));
self.addEventListener('fetch',event=>{
 const r=event.request;if(r.method!=='GET'||!r.url.startsWith(ROOT))return;
 const u=new URL(r.url);
 if(r.mode==='navigate'&&(u.pathname===new URL(ROOT).pathname||u.pathname===new URL(INDEX).pathname)){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE), cached=await cache.match(INDEX);
   if(cached)return cached;
   const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),5000);
   try{const response=await fetch(r,{cache:'no-store',signal:controller.signal});if(!response.ok)throw Error('HTTP '+response.status);return response;}
   catch{return new Response('Prima apertura online necessaria. Riprova con una connessione attiva.',{status:503});}finally{clearTimeout(timer);}
  })());
 }else if(ASSETS.some(p=>u.pathname===new URL(p,ROOT).pathname)){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(new URL(u.pathname,u.origin)))||fetch(r);})());
 }
});
