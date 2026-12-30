// English builds use whole phrases, never user input. Missing keys keep
// original identifiers, sample code, URLs and names untouched.
const acorn=require('acorn')
module.exports=function dictionary(words){
 const phrase=s=>s===' a '?' to ':s===' o '?' or ':s.replace(/^(\s*)([\s\S]*?)(\s*)$/,(_,a,k,b)=>a+(words(k)??k)+b)
 function fragment(s){
  if(!/[<>]|(?:aria-label|title|placeholder|alt)="/.test(s))return phrase(s)
  return s.split(/(<[^>]*>|^[^<>]*>|<[^>]*$)/).map((part,i)=>i%2?
   part.replace(/^([^<">]+)(?=")/,v=>phrase(v)).replace(/((?:aria-label|title|placeholder|alt|aria-description)=")([^"]*)/g,(_,attr,v)=>attr+phrase(v)):phrase(part)).join('')
 }
 function js(input){
  const tokens=acorn.tokenizer(input,{ecmaVersion:'latest',sourceType:'module'})
  let text='',at=0
  for(const tok of tokens){
   const kind=tok.type.label
   if(kind!=='string'&&kind!=='template')continue
   const q=kind==='string'?1:0
   const start=tok.start+q,end=tok.end-q
   const raw=input.slice(start,end)
   if(!raw)continue
   const out=fragment(raw)
   if(out===raw)continue
   const quote=input[tok.start]
   text+=input.slice(at,start)+(q?out.replace(new RegExp('(?<!\\\\)'+quote,'g'),'\\'+quote):out)
   at=end
  }
  return text+input.slice(at)
 }
 function html(source){
  return source.split(/(<(?:style|script)\b[^>]*>[\s\S]*?<\/(?:style|script)>)/gi)
   .map((p,i)=>i%2?p:fragment(p)).join('')
 }
 return {js,html}
}
