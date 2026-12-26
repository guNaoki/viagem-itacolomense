/*
  Passa os esboços (arte.jsx) a limpo "na mão": nanquim que engrossa e afina, lápis de cor com o papel
  aparecendo, hachura no lugar de sombra lisa e 3 quadros quase iguais, pra linha tremer de leve no site.
  Uso: node scripts/desenhos/gerar.mjs [nome,nome]   (precisa do playwright instalado, fora do projeto)
  Saída: public/img/desenhos/<nome>.webp, com os 3 quadros lado a lado.
*/
import { createRequire } from 'node:module'
import { writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'
const require = createRequire(import.meta.url)
const here = fileURLToPath(new URL('.', import.meta.url))
const out = here + '../../public/img/desenhos/'
const only = process.argv[2]?.split(',')

const js = await build({
  stdin: {
    contents: `import ART,{PAPEL} from './arte.jsx';import {renderToStaticMarkup as r} from 'react-dom/server';
      export default Object.fromEntries(Object.entries(ART).map(([k,A])=>[k,{size:PAPEL[k]||[160,130],svg:r(<A/>)}]))`,
    resolveDir: here, loader: 'jsx',
  },
  bundle: true, write: false, format: 'cjs', platform: 'node', jsx: 'automatic',
})
const mod = { exports: {} }
new Function('module', 'exports', 'require', js.outputFiles[0].text)(mod, mod.exports, require)
const arts = mod.exports.default

const { chromium } = require('playwright')
const browser = await chromium.launch()
mkdirSync(out, { recursive: true })
await Promise.all(Object.entries(arts).filter(([k]) => !only || only.includes(k)).map(async ([name, art]) => {
  const page = await browser.newPage()
  page.on('pageerror', (e) => console.log(name, e.message))
  const url = await page.evaluate(desenha, { name, ...art })
  const buf = Buffer.from(url.split(',')[1], 'base64')
  writeFileSync(out + name + '.webp', buf)
  console.log(name, Math.round(buf.length / 1024) + ' KB')
}))
await browser.close()

/* ---------- roda dentro do navegador ---------- */
function desenha({ name, svg, size: [W, H] }) {
  const PAD = 5, FRAMES = 3, INK = '#1c1917', PAPER = '#fffdf7'
  const S = 2.6
  const cw = Math.round((W + PAD * 2) * S), ch = Math.round((H + PAD * 2) * S)
  let seed = [...name].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0
  const hash = (x, y, k) => {
    let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(k + seed, 2246822519)
    h = Math.imul(h ^ (h >>> 13), 1274126177)
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295
  }
  // ruído suave, de -1 a 1
  const noise = (x, y, k) => {
    const xi = Math.floor(x), yi = Math.floor(y), f = (t) => t * t * (3 - 2 * t), u = f(x - xi), v = f(y - yi)
    const a = hash(xi, yi, k), b = hash(xi + 1, yi, k), c = hash(xi, yi + 1, k), d = hash(xi + 1, yi + 1, k)
    return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1
  }
  // a mão erra igual pra tudo que está no mesmo lugar: a forma entorta, mas as linhas continuam se encontrando
  const hand = ([x, y], fr, amp = 1) => [
    x + noise(x / 34, y / 34, 1) * 2.7 + noise(x / 11, y / 11, 2) * 0.8 + noise(x / 13, y / 13, 20 + fr) * 0.55 * amp,
    y + noise(x / 34, y / 34, 3) * 2.7 + noise(x / 11, y / 11, 4) * 0.8 + noise(x / 13, y / 13, 40 + fr) * 0.55 * amp,
  ]

  document.body.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${svg}</svg>`
  const root = document.querySelector('svg'), rootM = root.getScreenCTM().inverse()
  const NS = 'http://www.w3.org/2000/svg'
  const els = [...root.querySelectorAll('path')].filter((e) => !e.closest('clipPath')).map((e, id) => {
    const m = rootM.multiply(e.getScreenCTM()), k = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c))
    const subs = e.getAttribute('d').match(/[Mm][^M]*/g).map((d) => {
      const p = document.createElementNS(NS, 'path')
      p.setAttribute('d', d)
      const L = p.getTotalLength(), n = Math.max(2, Math.ceil((L * k) / 0.9)), pts = []
      for (let i = 0; i <= n; i++) {
        const q = p.getPointAtLength((L * i) / n)
        pts.push([m.a * q.x + m.c * q.y + m.e, m.b * q.x + m.d * q.y + m.f])
      }
      return { pts, closed: /z\s*$/i.test(d), len: L * k }
    })
    const at = (n) => e.getAttribute(n)
    const cls = at('class') || '', op = +(at('opacity') || 1)
    return {
      id, subs, cls, op, fill: cls.startsWith('fl') ? { 1: '#f0936f', 2: '#fad98a', 3: '#fffdf7' }[cls.slice(-1)] : at('fill') === 'none' ? null : at('fill'), fillOp: +(at('fill-opacity') || 1),
      stroke: at('stroke'), w: (+at('stroke-width') || 1) * k,
      main: cls === 'k', blob: op === 0.3 && !at('stroke'), shade: at('fill') === INK && op < 0.5,
      glow: at('stroke') === PAPER && op < 1 && cls === 'x',
      clip: e.closest('[clip-path]') && [80, 42, 30],
      fire: cls.startsWith('fl') ? cls.slice(-1) : 0, steam: cls.startsWith('st '),
    }
  })

  const mk = () => { const c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d'); g.lineCap = g.lineJoin = 'round'; return g }
  const grid = (fn) => { const g = mk(), im = g.createImageData(cw, ch); for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) im.data[(y * cw + x) * 4 + 3] = 255 * Math.max(0, Math.min(1, fn(x / S, y / S))); g.putImageData(im, 0, 0); return g.canvas }
  // lápis de cor: riscos na diagonal com o grão do papel; nanquim: quase cheio, com falhinhas
  const crayon = grid((x, y) => { const u = x * 0.8 + y * 0.6, v = -x * 0.6 + y * 0.8; return 0.86 + noise(u / 9, v / 0.75, 60) * 0.26 + noise(x / 0.55, y / 0.55, 61) * 0.3 + noise(x / 26, y / 26, 62) * 0.14 })
  const dry = grid((x, y) => 1.12 + noise(x / 0.5, y / 0.5, 63) * 0.26 + noise(x / 5, y / 5, 64) * 0.2)
  const X = (p) => [(p[0] + PAD) * S, (p[1] + PAD) * S]
  const trace = (g, list) => { g.beginPath(); list.forEach((pts) => { pts.forEach((p, i) => { const [x, y] = X(p); i ? g.lineTo(x, y) : g.moveTo(x, y) }); g.closePath() }) }
  const tmp = mk()
  const layer = (dst, tex, op, fn) => {
    tmp.globalCompositeOperation = 'source-over'; tmp.clearRect(0, 0, cw, ch); tmp.save(); fn(tmp); tmp.restore()
    if (tex) { tmp.globalCompositeOperation = 'destination-in'; tmp.drawImage(tex, 0, 0) }
    dst.globalAlpha = op; dst.drawImage(tmp.canvas, 0, 0); dst.globalAlpha = 1
  }
  // traço de pena: a pressão muda no caminho, afina nas pontas e o fechamento passa um tiquinho do começo
  const pen = (g, sub, pts, w, id, ends) => {
    let run = pts
    const over = sub.closed && sub.len > 24 ? 4 : 0
    if (over) run = pts.concat(pts.slice(1, 1 + over).map(([x, y], i) => [x + (i + 1) * 0.16, y - (i + 1) * 0.2]))
    const n = run.length
    for (let i = 1; i < n; i++) {
      const s = i * 0.9
      let p = 0.86 + noise(s / 15, id * 7.3, 70) * 0.34 + noise(s / 4, id * 3.1, 71) * 0.1
      // desce mais pesado do que sobe, como uma pena de verdade
      const dy = run[i][1] - run[i - 1][1], dx = run[i][0] - run[i - 1][0], l = Math.hypot(dx, dy) || 1
      p *= 1 + (dy / l) * 0.13
      if (ends && !sub.closed) p *= Math.min(1, 0.4 + Math.min(i, n - i) * 0.16)
      const a = X(run[i - 1]), b = X(run[i])
      g.lineWidth = Math.max(0.9, w * p * S); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke()
    }
  }

  const sheet = document.createElement('canvas'); sheet.width = cw * FRAMES; sheet.height = ch
  const sg = sheet.getContext('2d')
  for (let fr = 0; fr < FRAMES; fr++) {
    const g = mk()
    for (const e of els) {
      if (e.blob) continue
      const mv = (p) => {
        if (e.fire) { const up = Math.max(0, (182 - p[1]) / 40); return [p[0] + noise(p[1] / 11 + fr * 5, +e.fire, 80 + fr) * 4 * up, p[1] + noise(p[0] / 8, +e.fire, 90 + fr) * 5 * up] }
        if (e.steam) return [p[0] + Math.sin(p[1] / 5 + fr * 2.1) * 1.6, p[1] - fr * 1.5]
        return hand(p, fr)
      }
      const list = e.subs.map((s) => s.pts.map(mv))
      if (e.clip) { g.save(); const [cx, cy, r] = e.clip; trace(g, [Array.from({ length: 60 }, (_, i) => hand([cx + r * Math.cos((i * Math.PI) / 30), cy + r * Math.sin((i * Math.PI) / 30)], fr))]); g.clip() }
      if (e.shade) {
        // sombra = hachura cruzando a forma
        layer(g, dry, 0.62, (t) => {
          trace(t, list); t.clip('evenodd'); t.strokeStyle = INK
          for (let c = -H; c < W + H; c += 3.1) { const j = noise(c, 1, 100) * 0.8; const pts = []; for (let q = 0; q <= 14; q++) { const y = -PAD + ((H + 2 * PAD) * q) / 14; pts.push(hand([c + j + (H - y) * 0.75 - 20, y], fr)) } t.lineWidth = (0.75 + noise(c, 2, 101) * 0.25) * S; t.beginPath(); pts.forEach((p, i) => (i ? t.lineTo(...X(p)) : t.moveTo(...X(p)))); t.stroke() }
        })
      } else if (e.fill) {
        const dark = e.fill === INK || e.fill === '#5a4f48'
        if (e.fillOp === 1 && e.op > 0.7) { g.fillStyle = PAPER; trace(g, list); g.fill('evenodd') }
        if (e.fill !== PAPER || e.op < 1)
          layer(g, dark ? dry : crayon, e.op * e.fillOp, (t) => { t.fillStyle = e.fill; trace(t, list); t.fill('evenodd') })
      }
      if (e.steam) { layer(g, dry, 0.6, (t) => { t.strokeStyle = INK; list.forEach((p, i) => pen(t, e.subs[i], p, 2, e.id + i, true)) }) }
      else if (e.stroke && !(e.fill === INK && !e.main)) {
        const inkish = e.stroke === INK, tube = e.w > 5.5 || (!inkish && !e.glow && e.w > 3)
        const w = tube ? e.w : e.glow ? e.w * 0.7 : e.main ? e.w * 0.92 : e.w * 0.86
        if (tube) {
          const flat = (t, ww) => { t.strokeStyle = e.stroke; t.lineWidth = ww * S; list.forEach((p, i) => { t.beginPath(); p.forEach((q, j) => (j ? t.lineTo(...X(q)) : t.moveTo(...X(q)))); if (e.subs[i].closed) t.closePath(); t.stroke() }) }
          if (!inkish) { const c = e.stroke; e.stroke = PAPER; layer(g, null, 1, (t) => flat(t, w + 0.7)); e.stroke = c }
          layer(g, inkish ? dry : e.stroke === PAPER ? null : crayon, 1, (t) => flat(t, w + (inkish ? -0.3 + noise(fr, e.id, 110) * 0.3 : 0.4)))
        } else
          layer(g, inkish ? dry : crayon, inkish ? Math.min(1, e.op + 0.15) : e.op, (t) => { t.strokeStyle = e.stroke; list.forEach((p, i) => pen(t, e.subs[i], p, w, e.id * 3 + i, true)) })
      }
      if (e.clip) g.restore()
    }
    sg.drawImage(g.canvas, fr * cw, 0)
  }
  return sheet.toDataURL('image/webp', 0.62)
}
