const cacheName='ug-guide-v3'
const files=['./','./index.html','./app.js','./v3.js','./style.css','./data.js','./manifest.webmanifest','./icon192.png','./icon512.png','./font.woff2']
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)))
self.onfetch=e=>{
 const u=new URL(e.request.url)
 if(u.origin!==location.origin||e.request.method!=='GET'||![...files,'./kampala.webp'].some(f=>new URL(f,location.href).pathname===u.pathname))return
 e.respondWith(fetch(e.request).then(async res=>{
 if(res.ok){const c=await caches.open(cacheName);await c.put(e.request,res.clone())}
 return res
 }).catch(()=>caches.match(e.request,{ignoreSearch:true})))
}
