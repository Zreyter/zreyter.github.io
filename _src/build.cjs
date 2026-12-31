// From _src run npm install and npm run build. Both languages share the
// original graphics, styles, project IDs, repository links and public PDF.
const fs=require('node:fs')
const path=require('node:path')
const {minify}=require('terser')
const {minify:compactHTML}=require('html-minifier-terser')
const CleanCSS=require('clean-css')
const root=path.join(__dirname,'..')
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8')
function write(file,text){
 const dest=path.join(root,file)
 fs.mkdirSync(path.dirname(dest),{recursive:true})
 fs.writeFileSync(dest,text)
}
const js=async(src,module=false)=>(await minify(src,{module,ecma:2020,format:{comments:/^!/}})).code
const words=require('./en.json')
const loc=require('./localize.cjs')(key=>Object.hasOwn(words,key)?words[key]:undefined)
const summaries=require('./summaries.json')
const all=require('./projects.json'),icons=require('./icons.json')
const spanish=require('../cases.js'),english=require('./cases-en.cjs')
const origin='https://zreyter.com'
const seo=require('./discovery.cjs')(origin,'Zreyter',write)
const cache=require('./cache-build.cjs')(root,'portfolio')
const pathFor=(en,slug)=>(en?'/en/projects/':'/proyectos/')+slug+'/'
async function emit(file,input){
 const html=await compactHTML(input,{collapseWhitespace:true,conservativeCollapse:true,removeComments:true,keepClosingSlash:true,caseSensitive:true})
 write(file,html.trim()+'\n')
}
function contentOf(slug,en){
 const src=spanish.cases[slug],alt=english.cases[slug]
 if(!src||!alt)throw Error('Case missing '+slug)
 const records=(spanish.records[slug]||[]).map((r,i)=>{
  const copy={...r,...en?english.records[slug][i]:{}}
  for(const key of ['src','original'])if(copy[key])copy[key]='/'+copy[key]
  return copy
 })
 return {...src,...en?alt:{},records}
}
function renderCard(p,i,en,labRoot){
 const path=pathFor(en,p.slug)
 const action=p.lab?'<a href="'+labRoot+p.slug+'"':'<button type="button" data-demo="'+i+'"'
 return `<article><a class="caseOpen" aria-haspopup="dialog" data-slug="${p.slug}" href="${path}"><span class="num"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[i]}"/></svg>${p.category}</span><span class="name">${p.name}</span><span class="desc">${p.description}</span><span class="tools">${p.stack.split(' · ').map(t=>'<i>'+t+'</i>').join('')}</span></a>${action} class="demoBtn" aria-label="${en?'Try demo for':'Probar demo de'} ${p.name}"><svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 1L15 8 3 15Z"/></svg>${en?'Try demo':'Probar demo'}${p.lab?'</a>':'</button>'}</article>`
}
async function build(){
 const css=['base.css','../portfolio.css','locale.css','project.css'].map(read).join('\n')
 const styles=new CleanCSS({rebase:false,level:1}).minify(cache.insideAssets(css))
 if(styles.errors.length||styles.warnings.length)throw Error([...styles.errors,...styles.warnings].join('\n'))
 write('assets/portfolio.min.css',styles.styles)
 const localeScript=await js(read('locale.js'))
 for(const en of [false,true]){
  const tr=k=>en?words[k]??k:k
  const code=s=>en?loc.js(s):s
  const home=en?'/en/':'/',labRoot='https://lab.zreyter.com'+home
  const caseRoot=pathFor(en,'').slice(0,-1),otherRoot=pathFor(!en,'').slice(0,-1)
  const suffix=en?'.en':''
  const projects=all.map(p=>({...p,name:tr(p.name),description:tr(p.description),category:tr(p.category)}))
  const caseVersions={},data={}
  for(const {slug} of projects){
   const json=cache.media(JSON.stringify(contentOf(slug,en)))
   data[slug]=JSON.parse(json)
   const file='assets/cases/'+slug+suffix+'.json'
   write(file,json);caseVersions[slug]=cache.version(file)
  }
  const bundles={}
  for(const name of ['featured','catalog','art','detail','demos']){
   const common=['featured','catalog'].includes(name)?read('../previews.js')+'\n':''
   const chunk=await js(code(common+read(name+'.js')),true)
   const base='assets/'+name+'.min.js'
   const file=en&&read('../'+base)!==chunk?'assets/'+name+suffix+'.min.js':base
   write(file,chunk)
   bundles[name]=cache.asset(file).slice('assets/'.length)
  }
  const scripts=['menu.js','../app.js','gallery.js','navigation.js','preview-controller.js','../topology.js','routes.js','quote.js','../bridge.js']
  const globals=obj=>'const '+Object.entries(obj).map(([k,v])=>k+'='+JSON.stringify(v)).join(',')+';\n'
  async function entry(key,env,files){
   const filename='assets/'+key+suffix+'.min.js'
   const source=files.map(file=>code(read(file))).join('\n;\n')
   write(filename,await js('(()=>{\n'+globals(env)+cache.media(source)+'\n})();'))
   return '/'+cache.asset(filename)
  }
  const entryFile=await entry('portfolio',{bundles,projects,caseVersions,caseRoot,otherRoot,home,labRoot,caseSuffix:suffix},scripts)
  const projectFile=await entry('project',{bundles},['menu.js','preview-controller.js','project-entry.js','../bridge.js'])
  const theme=await js(code(read('../theme.js')))
  let template=read('index.html')
  if(en)template=loc.html(template)
  template=cache.media(template)
   .replace('<script src="theme.js"></script>',()=>'<script>'+theme+'</script>')
   .replace(/([" ])assets\//g,'$1/assets/')
   .replaceAll('"q54-f4fb3667.js"','"/q54-f4fb3667.js"')
   .replace('"./CV_Jose_Efren_Publico.pdf"','"/CV_Jose_Efren_Publico.pdf" hreflang="es"')
   .replace('/assets/portfolio.min.css','/'+cache.asset('assets/portfolio.min.css'))
   .replace('/assets/portfolio.min.js',entryFile)
   .replaceAll('https://lab.zreyter.com/',labRoot)
  const main=template
   .replace('<div id="work"></div>',()=>'<div id="work">'+projects.map((p,i)=>renderCard(p,i,en,labRoot)).join('')+'</div>')
   .replace('<button id="caseClose"',seo.localeLink(en,(en?'/':'/en/')+'#proyectos')+'<button id="caseClose"')
  await emit(home.slice(1)+'index.html',seo.head(main,{
   en,esPath:'/',enPath:'/en/',localeScript,kind:'profile',
   title:en?'Zreyter | Jose Efren Quintanilla Morales — Networking, AWS & IoT':'Zreyter | Jose Efren Quintanilla Morales — Redes, AWS e IoT',
   description:en?'Professional portfolio of Jose Efren Quintanilla Morales, also known as Zreyter. Explore networking, telecommunications, AWS, IoT and software projects.':'Portafolio profesional de Jose Efren Quintanilla Morales, conocido como Zreyter. Proyectos de redes, telecomunicaciones, AWS, IoT y desarrollo de software.',
   items:projects.map(({name,slug})=>({name,url:origin+pathFor(en,slug)}))
  }))
  // Separate, canonical HTML documents support search, sharing, direct entry
  // and reading without scripts. Reuse the interactive gallery and demo code.
  const section=re=>template.match(re)[0]
  const head=template.slice(0,template.indexOf('<body'))
   .replace(/<link rel="preload" href="\/q54-[^>]+>/,'').replace(entryFile,projectFile)
  const header=section(/<header>[\s\S]*?<\/header>/).replace(/href="#(inicio|destacados|proyectos|stack|servicios|perfil|contacto)"/g,'href="'+home+'#$1"')
  const footer=section(/<footer>[\s\S]*?<\/footer>/)
  const demo=section(/<dialog id="demo"[\s\S]*?<\/dialog>/)
  const frame=section(/<dialog id="caseStudy"[\s\S]*?<\/dialog>/)
  for(const [i,p] of projects.entries()){
   const {slug,name,category,stack}=p,info=data[slug]
   // Keep search snippets separate from the short descriptions on the cards.
   const description=summaries[slug]?.[en?'en':'es']
   if(!description)throw Error('Missing project summary for '+slug)
   const focus={'papas-rex':en?'Orders and sales':'Pedidos y ventas',trackpet:en?'Lost pet research':'Investigación sobre mascotas',snort:en?'Network alerts':'Alertas de red'}[slug]
   const pageTitle=(focus?name+' · '+focus:name)+' | Zreyter'
   const next=projects[(i+1)%projects.length],url=pathFor(en,slug)
   const links=info.repo?'https://github.com/Zreyter/'+info.repo:''
   const visual='<ol>'+info.steps.map(([a,b])=>'<li>'+a+'<span>'+b+'</span></li>').join('')+'</ol>'
   const body=frame.replace('<dialog id="caseStudy"',`<article id="caseStudy" data-slug="${slug}" data-stack="${stack}"`)
    .replace('</dialog>','</article>').replace('<small id="caseCategory"></small>','<small id="caseCategory">'+category+'</small>')
    .replace('<h2 id="caseTitle"></h2>','<h1 id="caseTitle">'+name+'</h1>')
    .replace(/<button id="caseClose"[^>]*>.*?<\/button>/,'')
    .replace('<div id="caseVisual"></div>','<div id="caseVisual">'+visual+'</div>')
    .replace('<div class="caseSlider">','<div class="caseSlider" hidden>')
    .replace(/(<div id="caseStack"[^>]*>)/,(_,start)=>start+stack.split(' · ').map(t=>'<i>'+t+'</i>').join(''))
    .replace('<h3 id="caseChallenge"></h3>','<h2 id="caseChallenge">'+info.challenge+'</h2>')
    .replaceAll('<h4>','<h3>').replaceAll('</h4>','</h3>')
    .replace(/(<p id="case(Role|Tech|Proof)">)<\/p>/g,(_,start,k)=>start+info[{Role:'role',Tech:'tech',Proof:'evidence'}[k]]+'</p>')
    .replace('id="caseRepo" hidden',links?'id="caseRepo" href="'+links+'"':'id="caseRepo" hidden')
    .replace('id="caseLab" class="cta" hidden',p.lab?'id="caseLab" class="cta" href="'+labRoot+slug+'"':'id="caseLab" hidden')
    .replace('id="caseLocal" class="cta" hidden',p.lab?'id="caseLocal" hidden':'id="caseLocal" class="cta"')
   const html=`${head}<body class="study" id="inicio">${header}
    <main><div class="trail"><a href="${home}#proyectos">${tr('Todos los proyectos')}</a><span aria-hidden="true">/</span>${category}</div>
    ${body}<div class="nextCase"><span>${en?'Next project':'Siguiente proyecto'}</span><a href="${pathFor(en,next.slug)}">${next.name}</a></div></main>
    ${footer}${demo}<script type="application/json" id="projectData">${JSON.stringify(info).replace(/</g,'\\u003c')}</script>
    </body></html>`
   await emit(url.slice(1)+'index.html',seo.head(html,{en,esPath:pathFor(false,slug),enPath:pathFor(true,slug),localeScript,kind:'case',title:pageTitle,description,
    details:{name,keywords:stack.split(' · '),abstract:info.challenge,...(links?{sameAs:links}:{}),...(p.lab?{associatedMedia:{'@type':'MediaObject',name:name+' · Demo',url:labRoot+slug}}:{})}}))
  }
 }
 seo.finish()
 await cache.worker(js)
}
build().catch(error=>{console.error(error);process.exitCode=1})
