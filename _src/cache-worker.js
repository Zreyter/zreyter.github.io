// The build supplies CACHE and FILES. Only exact local, content-versioned
// requests are eligible. Documents, redirects, forms and downloads stay native.
const allowed=new Set(FILES.map(path=>new URL(path,self.registration.scope).href))
const open=()=>caches.open(CACHE).catch(()=>null)
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const cache=await open()
  if(cache){
   const old=(await cache.keys()).filter(key=>!allowed.has(key.url))
   await Promise.all(old.map(key=>cache.delete(key)))
  }
 })().catch(()=>{}).then(()=>self.clients.claim()))
})
async function respond(event){
 const request=event.request
 const cache=await open()
 if(!cache)return fetch(request)
 const hit=await cache.match(request).catch(()=>null)
 if(hit)return hit
 const res=await fetch(request)
 const policy=res.headers.get('Cache-Control')||''
 const vary=res.headers.get('Vary')||''
 const type=res.headers.get('Content-Type')||''
 if(res.status===200&&res.type==='basic'&&!res.redirected&&
    !/private|no-store|no-cache/i.test(policy)&&!/(?:\*|cookie|authorization)/i.test(vary)&&
    !/html/i.test(type)&&!res.headers.has('Content-Range')){
  event.waitUntil(cache.put(request,res.clone()).catch(()=>{}))
 }
 return res
}
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.method!=='GET'||r.mode==='navigate'||r.destination==='document'||
    !allowed.has(r.url)||!['default','force-cache'].includes(r.cache)||
    r.headers.has('Range')||r.headers.has('Authorization'))return
 event.respondWith(respond(event))
})
