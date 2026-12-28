// Simplified OSPF area. Each bidirectional link has equal cost in both directions.
;(() => {
 'use strict'
 const byId = id => document.getElementById(id)
 const svg = byId('network')
 const nodes = new Map(Array.from(svg.querySelectorAll('[data-node]'), element =>
  [element.dataset.node, { element, x: +element.getAttribute('x'), y: +element.getAttribute('y') }]))
 const point = name => nodes.get(name).x + ' ' + nodes.get(name).y
 const edges = [
  ['R1', 'R2', 10], ['R2', 'R4', 10], ['R2', 'R3', 5], ['R1', 'R3', 20], ['R3', 'R4', 20]
 ].map(([a, b, cost]) => ({a, b, cost, up: true}))
 const info = byId('routeInfo'), reset = byId('restoreLinks')
 const motion = byId('packetToggle'), media = matchMedia('(prefers-reduced-motion: reduce)')
 const cables = byId('cables'), packets = byId('traffic')
 const ns = 'http://www.w3.org/2000/svg'
 function make(parent, tag, attrs) {
  const elem = document.createElementNS(ns, tag)
  for (const [key, value] of Object.entries(attrs)) elem.setAttribute(key, value)
  parent.append(elem)
  return elem
 }
 function cable(a, b) {
  const group = make(cables, 'g', {class:'wire'})
  const d = 'M' + point(a) + ' L' + point(b)
  make(group, 'path', {d, class:'sheath'})
  make(group, 'path', {d, class:'core'})
  return group
 }
 const access = [cable('PC','R1'), cable('R4','SRV')]
 for (const edge of edges) {
  const {a,b} = edge
  edge.wire = cable(a,b)
  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'linkCost'
  button.style.left = (nodes.get(a).x + nodes.get(b).x) * 50 / 600 + '%'
  button.style.top = (nodes.get(a).y + nodes.get(b).y) * 50 / 344 + '%'
  const label = 'Enlace ' + a + ' a ' + b + ', costo ' + edge.cost
  button.setAttribute('aria-label',label)
  button.append(document.createElement('span'))
  button.addEventListener('click', () => {
   edge.up = !edge.up
   render()
  })
  byId('switches').append(button)
  edge.button = button
 }
 // Shortest path from R1 to R4. Hosts are fixed endpoints outside the cost calculation.
 function shortestPath(links) {
  const costs = new Map([['R1',0]]), previous = new Map()
  const pending = new Set(['R1','R2','R3','R4'])
  while (pending.size) {
   let current, best = Infinity
   for (const node of pending) {
    if (costs.get(node) < best) {
     best = costs.get(node)
     current = node
    }
   }
   if (!current) return null
   if (current === 'R4') {
    const path = []
    for (let node = current; node; node = previous.get(node)) path.unshift(node)
    return {path, cost:best}
   }
   pending.delete(current)
   for (const {a,b,cost,up} of links) {
    if (!up || (current !== a && current !== b)) continue
    const next = current === a ? b : a
    if (pending.has(next) && best + cost < (costs.get(next) ?? Infinity)) {
     costs.set(next,best+cost)
     previous.set(next,current)
    }
   }
  }
  return null
 }
 let paused = media.matches || Boolean(navigator.connection?.saveData)
 let visible = !('IntersectionObserver' in window)
 function syncMotion() {
  motion.title = paused ? 'Animar paquetes' : 'Pausar paquetes'
  motion.setAttribute('aria-label',motion.title)
  motion.classList.toggle('paused',paused)
  if (paused || !visible || activity.covered || activity.scrolling || motion.disabled) svg.pauseAnimations?.()
  else svg.unpauseAnimations?.()
 }
 function render() {
  const route = shortestPath(edges)
  const path = route ? ['PC', ...route.path, 'SRV'] : []
  const changed = edges.some(e => !e.up)
  document.querySelector('.netHint').textContent = changed
   ? 'Toca la × para reconectar un enlace.'
   : 'Toca un número para cortar el enlace y ver la nueva ruta.'
  for (const [name, node] of nodes) node.element.classList.toggle('lit',path.includes(name))
  for (const line of access) line.classList.toggle('lit',!!route)
  for (const {a,b,cost,up,wire,button} of edges) {
   const used = up && path.includes(a) && path.includes(b) && Math.abs(path.indexOf(a)-path.indexOf(b)) === 1
   for (const element of [wire,button]) {
    element.classList.toggle('down',!up)
    element.classList.toggle('lit',used)
   }
   button.setAttribute('aria-pressed',String(up))
   button.title = (up ? 'Desactivar ' : 'Reconectar ') + a + ' – ' + b + ' · Costo ' + cost
   button.firstChild.textContent = up ? cost : '×'
  }
  reset.disabled = !changed
  info.classList.toggle('offline',!route)
  info.textContent = route ? route.path.join(' → ') + '  ·  Costo ' + route.cost : 'Sin ruta al servidor'
  packets.replaceChildren()
  motion.disabled = !route
  if (route) {
   const d = 'M' + path.map(point).join(' L')
   // A common clock keeps the particles equally spaced after each change of route.
   const duration = path.length === 6 ? 4.2 : 3.3
   for (let i = 0; i < 3; i++) {
    const packet = make(packets,'use',{href:'#spark'})
    make(packet,'animateMotion',{path:d, dur:duration+'s', begin:(-duration*(i+.32)/3)+'s', repeatCount:'indefinite'})
   }
   svg.setCurrentTime?.(0)
  }
  syncMotion()
 }
 reset.addEventListener('click',()=>{
  for (const e of edges) e.up = true
  render()
 })
 motion.addEventListener('click',()=>{paused = !paused; syncMotion()})
 media.addEventListener('change',event=>{paused=event.matches||!!navigator.connection?.saveData;syncMotion()})
 activity.watch(syncMotion)
 if ('IntersectionObserver' in window) new IntersectionObserver(([entry])=>{
  visible = entry.isIntersecting
  syncMotion()
 }).observe(svg)
 render()
})()

;(() => {
 const button = document.getElementById('copyLinkedIn')
 const status = document.getElementById('copyStatus')
 const link = document.querySelector('#contacto a[href*="linkedin.com"]')
 const fallback = document.getElementById('profileURL')
 let timeout
 button.addEventListener('click',async()=>{
  clearTimeout(timeout)
  try {
   await navigator.clipboard.writeText(link.href)
   fallback.hidden=true
   status.textContent='Enlace de LinkedIn copiado'
   timeout=setTimeout(()=>{status.textContent=''},3000)
  } catch {
   status.textContent='Selecciona y copia el enlace'
   fallback.value=link.href
   fallback.hidden=false
   fallback.focus()
   fallback.select()
  }
 })
})()
