// Run npm install and npm run build from _src after changing the HTML, CSS or scripts.
// The original Q54 animation and the downloadable CV are independent assets.
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const { minify } = require('terser')
const { minify: compactHTML } = require('html-minifier-terser')
const CleanCSS = require('clean-css')
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8')
const write = (file, text) => fs.writeFileSync(path.join(__dirname, '..', file), text)
const version = text => crypto.createHash('sha256').update(text).digest('hex').slice(0, 10)
const js = async src => (await minify(src, { ecma: 2020, format: {comments: /^!/} })).code

async function build() {
  const styles = new CleanCSS({rebase:false, level:1}).minify(read('base.css')+'\n'+read('../portfolio.css'))
  if (styles.errors.length || styles.warnings.length) throw Error([...styles.errors,...styles.warnings].join('\n'))
  const scripts = [
    'menu.js', '../app.js', 'gallery.js', 'navigation.js', '../topology.js',
    '../previews.js', '../cases.js', '../bridge.js'
  ]
  const code = await js('(()=>{\n'+scripts.map(read).join('\n;\n')+'\n})();')
  const theme = await js(read('../theme.js'))
  const template = read('index.html')
    .replace('<script src="theme.js"></script>', () => '<script>'+theme+'</script>')
    .replace('portfolio.min.css','portfolio.min.css?v='+version(styles.styles))
    .replace('portfolio.min.js','portfolio.min.js?v='+version(code))
  const html = await compactHTML(template, {
    collapseWhitespace:true, conservativeCollapse:true, removeComments:true,
    keepClosingSlash:true, caseSensitive:true
  })
  write('assets/portfolio.min.css', styles.styles)
  write('assets/portfolio.min.js',code)
  write('index.html',html.trim()+'\n')
}
build().catch(e=>{console.error(e);process.exitCode=1})
