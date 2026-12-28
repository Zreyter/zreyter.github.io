// One content revision per asset. The CSS, font preloads, SVG references and
// the worker allowlist must use exactly the same URL, including its query.
const fs=require('node:fs')
const path=require('node:path')
const crypto=require('node:crypto')
module.exports=function cacheBuild(root,name){
 const urls=new Map()
 function version(file){
  if(!urls.has(file)){
   const bytes=fs.readFileSync(path.join(root,file))
   urls.set(file,crypto.createHash('sha256').update(bytes).digest('hex').slice(0,10))
  }
  return urls.get(file)
 }
 function asset(file){return file+'?v='+version(file)}
 function media(text){
  return text.replace(/\b(?:assets|evidencias)\/[\w-]+\.(?:woff2|png|webp|svg)(?![\w?])/g,asset)
 }
 function insideAssets(text){
  return text.replace(/url\((['"]?)([\w-]+\.(?:woff2|webp))\1\)/g,(_,quote,file)=>
   'url("'+file+'?v='+version('assets/'+file)+'")')
 }
 async function worker(minify){
  const files=[...urls.keys()].sort().map(asset)
  // A resource with a content fingerprint in its filename needs no query.
  for(const file of fs.readdirSync(root)){
   const hash=file.match(/^q54-([a-f0-9]{8})\.js$/)?.[1]
   if(hash&&crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex').startsWith(hash))files.push(file)
  }
  const config='const CACHE='+JSON.stringify('zreyter-'+name+'-assets-v1')+',FILES='+JSON.stringify(files)+';\n'
  const code=fs.readFileSync(path.join(__dirname,'cache-worker.js'),'utf8')
  fs.writeFileSync(path.join(root,'sw.js'),await minify(config+code))
 }
 return {asset,version,media,insideAssets,worker}
}
