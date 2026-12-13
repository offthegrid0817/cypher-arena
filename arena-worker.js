// The build pins this client to the exact byte content of the phone home page.
const scope=self.registration.scope
const key='cypher-phone-'+new URL(scope).pathname+'-'
const version=key+'7c70cd01b1541f'
const integrity='sha256-fHDNAbFUH4Mf9S0hxEgU79hy9JjPbA9GW0fow5NCkRM='
async function seed(){
 const cache=await caches.open(version)
 // The page is usually in the browser HTTP cache. A stale or incomplete
 // download must never evict the last playable revision.
 const read=cache=>fetch(scope,{mode:'same-origin',cache,integrity,redirect:'error'})
 const response=await read('force-cache').catch(()=>read('reload'))
 if(response.status!==200||!(response.headers.get('content-type')||'').includes('text/html'))throw Error('Mobile page unavailable')
 await cache.put(scope,response)
 await self.skipWaiting()
}
self.addEventListener('install',event=>event.waitUntil(seed()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(key)&&name!==version)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.method!=='GET'||!r.url.startsWith(scope)||r.headers.has('range'))return
 const u=new URL(r.url)
 const file=u.pathname.slice(new URL(scope).pathname.length)
 const page=r.mode==='navigate'&&(file===''||file==='index.html')
 if(!page&&!/^(img|audio)\/[a-z0-9-]+\.(webp|mp3|json)$/i.test(file))return
 if(!page&&u.search)return
 event.respondWith((async()=>{
  const cache=await caches.open(version).catch(()=>null)
  const hit=cache&&await cache.match(page?scope:r).catch(()=>null)
  if(hit)return hit
  // Optional music and portraits may not have been requested before
  // connectivity was lost. Return an ordinary unavailable response.
  const response=await fetch(r).catch(()=>new Response(null,{status:503,statusText:'Offline'}))
  if(!page&&cache&&response.status===200&&response.type==='basic'){
   const copy=response.clone()
   event.waitUntil(cache.put(r,copy).catch(()=>{}))
  }
  return response
 })())
})
