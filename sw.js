/* Sosiégate: caché para uso sin internet. Subir el número al cambiar archivos. */
const CACHE='sosiegate-v11';
const FILES=['./','./index.html','./manifest.webmanifest','./guardar.js','./mantenimiento.js','./actualizacion.js','./luilab-firma.js','./mant-config.js','./icon.svg','./icon-192.png','./icon-512.png','./icon-maskable-512.png'].concat(['gallo1','gallo2','gallina1','gallina2','gato1','gato2','gato3','pajaros1','pajaros2','lluvia_r1','lluvia_r2','rio1','rio2','ranas'].map(n=>'./sonidos/'+n+'.ogg'));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('sosiegate-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res&&res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return res}).catch(()=>caches.match('./index.html'))))});
// Aviso de actualización: permite activar de inmediato una versión nueva que esté esperando.
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});
