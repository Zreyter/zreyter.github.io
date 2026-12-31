// Emit static and reciprocal links for both language versions.
const escape=t=>String(t).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const person='Jose Efren Quintanilla Morales'
const author={'@type':'Person','@id':'https://zreyter.com/#jose-efren',name:person,alternateName:'Zreyter',url:'https://zreyter.com/',sameAs:['https://github.com/Zreyter','https://www.linkedin.com/in/jose-efren-quintanilla-morales/'],knowsAbout:['OSPF','IPv6','AWS','IoT','Python']}
function localeLink(en,path){
 const label=en?'Cambiar a español':'Switch to English'
 const code=en?'es':'en'
 return `<a class="langSwap" href="${path}" data-language="${path}" hreflang="${code}" lang="${code}" aria-label="${label}" title="${label}"><svg width="16" height="16" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="8.5"/><ellipse cx="10" cy="10" rx="3.7" ry="8.5"/><path d="M1.5 10h17"/></svg>${code.toUpperCase()}</a>`
}
module.exports=function discovery(origin,brand,write){
 const pages=new Map()
 function head(html,{en,esPath,enPath,title,description,kind,details={},items=[],localeScript}){
  const es=origin+esPath,eng=origin+enPath,url=en?eng:es,lang=en?'en':'es-MX'
  if(pages.has(url))throw Error('Duplicate URL '+url)
  pages.set(url,{es,eng})
  const image=origin+'/q54.png'
  const ref={'@id':author['@id']}
  const site={'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:brand,inLanguage:['es-MX','en'],creator:ref,publisher:ref}
  const page={'@type':kind==='profile'?'ProfilePage':items.length?'CollectionPage':'WebPage','@id':url+'#page',url,inLanguage:lang,name:title,description,image,isPartOf:{'@id':site['@id']},author:ref}
  const graph=[author,site,page]
  if(kind==='profile')page.mainEntity=ref
  if(items.length){
   const list={'@type':'ItemList','@id':url+'#catalog',numberOfItems:items.length,itemListElement:items.map(({name,url},index)=>({'@type':'ListItem',position:index+1,name,url}))}
   graph.push(list)
   page[kind==='profile'?'hasPart':'mainEntity']=kind==='profile'?items.map(({name,url})=>({'@type':'WebPage',name,url})):{'@id':list['@id']}
   if(kind==='profile')page.mentions={'@id':list['@id']}
  }
  if(kind==='case'||kind==='lab'){
   const work={'@type':kind==='lab'?'WebApplication':'CreativeWork','@id':url+'#work',url,description,inLanguage:lang,author:ref,...details}
   graph.push(work);page.mainEntity={'@id':work['@id']}
   const home=origin+(en?'/en/':'/')
   const crumb={'@type':'BreadcrumbList','@id':url+'#trail',itemListElement:[{'@type':'ListItem',position:1,name:brand,item:home},{'@type':'ListItem',position:2,name:details.name,item:url}]}
   page.breadcrumb={'@id':crumb['@id']};graph.push(crumb)
  }
  const meta=`<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}"><meta name="author" content="${person} (${author.alternateName})">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${es}"><link rel="alternate" hreflang="en" href="${eng}"><link rel="alternate" hreflang="x-default" href="${es}">
<meta property="og:site_name" content="${brand}"><meta property="og:type" content="${kind==='case'?'article':'website'}">
<meta property="og:url" content="${url}"><meta property="og:locale" content="${en?'en_US':'es_MX'}"><meta property="og:locale:alternate" content="${en?'es_MX':'en_US'}">
<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}">
<meta property="og:image" content="${image}"><meta property="og:image:width" content="512"><meta property="og:image:height" content="512"><meta property="og:image:alt" content="Zreyter · Q54">
<meta name="twitter:card" content="summary"><meta name="twitter:title" content="${escape(title)}">
<meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${image}"><meta name="twitter:image:alt" content="Zreyter · Q54">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c')}</script>
<script>${localeScript}</script>`
  return html.replace(/<html lang="[^"]+"/,`<html lang="${lang}"`)
   .replace(/<meta name="description"[^>]*>/g,'')
   .replace(/<title>[^<]*<\/title>/,()=>meta)
   .replace('<button id="theme"',localeLink(en,en?esPath:enPath)+'<button id="theme"')
 }
 function finish(){
  const entries=[]
  for(const [url,{es,eng}] of pages){
   if(!pages.has(es)||!pages.has(eng))throw Error('Missing language '+url)
   entries.push(`<url><loc>${url}</loc><xhtml:link rel="alternate" hreflang="es" href="${es}"/><xhtml:link rel="alternate" hreflang="en" href="${eng}"/><xhtml:link rel="alternate" hreflang="x-default" href="${es}"/></url>`)
  }
  write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+entries.join('\n')+'\n</urlset>\n')
  write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
 }
 return {head,finish,localeLink}
}
