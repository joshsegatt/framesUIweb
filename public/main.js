// The landing page. No libraries: one loop, which runs only what is on screen.
import { T } from '/textos.js'
const pt = /^pt/.test(document.documentElement.lang), L = pt ? 'pt' : 'en', t = T[L]
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, cel = matchMedia('(max-width: 899px)')
const poupa = !!navigator.connection?.saveData, leve = () => cel.matches || poupa
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, suave = t => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10) }, sai = t => 1 - Math.pow(1 - clamp(t), 4), fase = (y, a, b) => clamp((y - a) / (b - a))
const AV1 = document.createElement('video').canPlayType('video/mp4; codecs="av01.0.08M.10"') !== '', clipe = n => `/media/${n === 'filme' ? 'reel' : 'novo'}/${n}${leve() ? '-s' : ''}${AV1 ? '.av1' : ''}.mp4`
const toca = v => { if (parado || calmo) return; const p = v.play(); if (p) p.catch(() => {}) }
document.addEventListener('error', e => { const v = e.target; if (v.tagName === 'VIDEO' && v.src.includes('.av1.mp4')) { v.src = v.src.replace('.av1.mp4', '.mp4'); if (!v.controls) toca(v) } }, true)
const foto = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src })
let parado = false

/* ---------- abertura: a cena que muda ---------- */
const PEDIDO = { dia: t.d0, noite: t.d1, neve: t.d2, deserto: t.d3 }
const KS = Object.keys(PEDIDO), sc = Object.fromEntries($$('.sc').map(e => [e.dataset.k, e])), chips = $$('#chips button'), pedido = $('#pedido')
let cena = 'dia', andando = null, sozinho = !calmo, relogio = 0, digita = 0, camada = 1
const pronta = k => { const e = sc[k]; if (!e.src) e.src = `/media/novo/${k}${leve() ? '-s' : ''}.webp`; return e.decode().catch(() => {}) }
function escreve(s) { clearInterval(digita); if (calmo) { pedido.textContent = s; return } let i = 0; digita = setInterval(() => { i += 2; pedido.textContent = s.slice(0, i); if (i >= s.length) clearInterval(digita) }, 18) }
async function troca(k, rapido) {
  if (k === cena) return; const de = cena; cena = k; chips.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); escreve(PEDIDO[k]); await pronta(k); if (cena !== k) return
  const e = sc[k], b = chips.find(c => c.dataset.k === k).getBoundingClientRect(), x = b.width ? b.left + b.width / 2 : innerWidth / 2, y = b.width ? b.top : innerHeight; e.style.zIndex = ++camada; e.classList.add('on'); andando?.finish()
  const limpa = () => KS.forEach(o => { if (o !== cena) { sc[o].classList.remove('on') } })
  if (calmo) return limpa()
  andando = e.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(Math.max(x, innerWidth - x), y) * 1.04}px at ${x}px ${y}px)` }], { duration: rapido ? 420 : 950, easing: 'cubic-bezier(.45,0,.15,1)' }); andando.onfinish = limpa
}
chips.forEach(b => { b.addEventListener('click', () => { sozinho = false; clearTimeout(relogio); troca(b.dataset.k) }); b.addEventListener('pointerenter', () => pronta(b.dataset.k)) })
function roda() { relogio = setTimeout(() => { if (!sozinho) return; if (!parado && !document.hidden && scrollY < innerHeight * .08) troca(KS[(KS.indexOf(cena) + 1) % 4]); roda() }, 3400) }
addEventListener('load', () => setTimeout(() => { foto('/media/novo/cue-oco.webp').then(i => { oco = i; ultimoP = -1 }).catch(() => {}); pronta('noite'); if (sozinho) roda() }, 900))

/* ---------- túnel (WebGL) ---------- */
const tCanvas = $('#tunel'); let tunel = null
async function fazTunel() {
  const gl = tCanvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' }); if (!gl) { document.documentElement.classList.add('sem-gl'); return }
  const img = await foto(`/media/novo/tunel${leve() ? '-s' : ''}.webp`), sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o }, p = gl.createProgram()
  gl.attachShader(p, sh(gl.VERTEX_SHADER, `#version 300 es
in vec2 c;in vec4 t;uniform float z,g;uniform vec2 e;out vec2 u;out float f;flat out float n;
void main(){float D=17.1,w=mod(t.x*1.9+z,D)-15.0;vec2 q=c*vec2(1.25,.78);float a=radians(t.y+g+180.);vec3 P=vec3(q.x,-4.55-q.y*.2,q.y*.98+w);P.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*P.xy;
float d=7.6-P.z;gl_Position=vec4(P.xy*e*7.6,(d-1.)*.1,d);u=t.w>.5?-c:c;n=t.z;f=clamp((w+15.)/4.2,0.,1.)*(1.-clamp((w-.4)/1.7,0.,1.));}`))
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float;in vec2 u;in float f;flat in float n;uniform sampler2D s;uniform float k;out vec4 o;
void main(){vec2 b=abs(u)*vec2(1.25,.78)-vec2(1.19,.72);float r=length(max(b,0.))-.06,a=1.-smoothstep(-.012,.012,r);if(a<.01)discard;vec2 v=(vec2(u.x,-u.y)*.985+1.)/2.;o=vec4(texture(s,(vec2(mod(n,4.),floor(n/4.))+v)/vec2(4.,6.)).rgb*f*k*a+vec3(.0196,.0196,.0235)*(1.-f*k*a),1.);}`))
  gl.linkProgram(p); gl.useProgram(p); const v = [], N = 11; let m = 0
  for (let r = 0; r < 9; r++) for (let j = 0; j < N; j++, m++) { const a = j / N * 360 + (r % 2 ? 16 : 0), i = (m * 7 + r * 5) % 24; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) v.push(x, y, r, a, i, a > 95 && a < 265 ? 1 : 0) }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); const lc = gl.getAttribLocation(p, 'c'), lt = gl.getAttribLocation(p, 't'); gl.enableVertexAttribArray(lc); gl.vertexAttribPointer(lc, 2, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(lt); gl.vertexAttribPointer(lt, 4, gl.FLOAT, false, 24, 8)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameterf(gl.TEXTURE_2D, gl.TEXTURE_MAX_LOD, 3); const af = gl.getExtension('EXT_texture_filter_anisotropic'); if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, 8)
  gl.enable(gl.DEPTH_TEST); gl.clearColor(.0196, .0196, .0235, 1); const U = n => gl.getUniformLocation(p, n), uz = U('z'), ug = U('g'), ue = U('e'), uk = U('k')
  tunel = (z, g, k) => { const W = tCanvas.width, H = tCanvas.height, w = innerWidth, h = innerHeight, s = Math.max(w * .62, Math.min(h, w * 1.75)) / 9; gl.viewport(0, 0, W, H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniform1f(uz, z); gl.uniform1f(ug, g); gl.uniform2f(ue, s * 2 / w, s * 2 / h); gl.uniform1f(uk, k); gl.drawArrays(gl.TRIANGLES, 0, v.length / 6) }
}

/* ---------- a câmera: cena -> filme -> rosto do Cue -> túnel ---------- */
const cam = $('#topo'), caixa = $('#cena'), filme = $('#filme'), capa = $('#capa'), cx = capa.getContext('2d'), abre = $('#abre'), sombra = $('#sombra'), tCinema = $('#cinema'), tFundo = $('#fundo')
const OCO = { w: 1206, h: 918, x: 371, y: 133.5, fw: 525, fh: 421.5, r: 78 }, AR = 1600 / 880; let oco = null, vw = 0, vh = 0, dpr = 1, camTopo = 0, camH = 1, vooZ = 0, ultimoP = -1, cheia = false
const mostra = (e, o, y = 0) => { const v = o > .004; e.style.visibility = v ? 'visible' : 'hidden'; e.style.opacity = o.toFixed(3); e.style.transform = y ? `translateY(${y.toFixed(1)}px)` : ''; e.inert = o < .5 }
function mede() { vw = innerWidth; vh = $('#pin').offsetHeight; dpr = Math.min(devicePixelRatio || 1, leve() ? 1.5 : 2); for (const c of [capa, tCanvas]) { const d = c === tCanvas ? Math.min(dpr, 1.5) : dpr; c.width = vw * d; c.height = vh * d } camTopo = cam.offsetTop; camH = cam.offsetHeight - vh; ultimoP = -1 }
function camera(y, dt, agora) {
  const u = (y - camTopo) / vh, perto = u < camH / vh + 1; if (!perto) { filme.pause(); return }
  if (u > .06 && !filme.src) { filme.src = clipe('cena'); if (!tunel) fazTunel().then(() => { ultimoP = -1 }).catch(() => {}) }
  if (u > .16 && cena !== 'dia') { sozinho = false; troca('dia', true) } if (u <= .02 && sozinho === false && filme.classList.contains('on')) { filme.classList.remove('on'); filme.pause() }
  const roda = u > .22 && u < 3.6; if (roda && filme.paused && filme.src) toca(filme); else if (!roda && !filme.paused && u < .1) { filme.pause(); filme.currentTime = 0 } filme.classList.toggle('on', u > .26 && filme.readyState > 2 && !calmo)
  let ida = suave(fase(u, .55, 1.6)), entra = suave(fase(u, 2.35, 3.35)); if (calmo) { ida = u > 1 ? 1 : 0; entra = u > 2.2 ? 1 : 0 }
  mostra(abre, 1 - fase(u, .1, .42), -fase(u, .1, .42) * 60); const c1 = fase(u, 1.35, 1.7) * (1 - fase(u, 2.3, 2.55)); mostra(tCinema, calmo ? +(ida && !entra) : c1, calmo ? 0 : (1 - sai(fase(u, 1.35, 1.8))) * 70); const c2 = calmo ? entra : fase(u, 3.2, 3.6); mostra(tFundo, c2); if (c2) tFundo.style.transform = `scale(${mix(.94, 1, sai(c2))})`
  sombra.style.opacity = 1 - fase(ida, .1, .4) + fase(entra, .6, .9)
  const p = ida * 10 + entra; if (p !== ultimoP || entra > .2) {
    ultimoP = p; const alto = vh > vw, baixo = alto && vh < 720, s0 = Math.max(vw / OCO.fw, vh / OCO.fh) * 1.22, s1 = alto ? Math.min(vw * .94 / OCO.w, vh * (baixo ? .34 : .5) / OCO.h) : Math.min(vh * .82 / OCO.h, vw * .52 / OCO.w), s2 = Math.max(vw / OCO.fw, vh / OCO.fh) * 1.9, s = Math.exp(mix(mix(Math.log(s0), Math.log(s1), ida), Math.log(s2), entra))
    const lx = alto ? .5 : .705, ly = alto ? (baixo ? .77 : .67) : .45, X = mix(mix(.5, lx, ida), .5, entra) * vw, Y = mix(mix(.5, ly, ida), .5, entra) * vh, hw = OCO.fw * s, hh = OCO.fh * s
    const Wc = Math.max(vw, vh * AR), Wr = Math.max(OCO.fw, OCO.fh * AR) * s1, W = Math.max(Math.exp(mix(Math.log(Wc), Math.log(Wr), ida)), Math.min(hw, vw), Math.min(hh, vh) * AR) * (entra ? Math.max(1, Math.min(s / s1, Wc / Wr * 1.02)) : 1), k = W / Wc
    caixa.style.width = Wc + 'px'; caixa.style.height = Wc / AR + 'px'; caixa.style.transform = `translate(${(X - W / 2).toFixed(2)}px,${(Y - W / AR / 2).toFixed(2)}px) scale(${k.toFixed(5)})`; const some = calmo ? entra : fase(entra, .3, .78); caixa.style.opacity = 1 - some; caixa.style.visibility = some >= 1 ? 'hidden' : ''
    cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, vw, vh); const L = X - hw / 2, T = Y - hh / 2, livre = OCO.r * s * .3; cheia = L < -livre && T < -livre && L + hw > vw + livre && T + hh > vh + livre
    if (!cheia) { const g = cx.createRadialGradient(X, Y, 0, X, Y, Math.max(vw, vh) * .72); g.addColorStop(0, '#ff8f45'); g.addColorStop(.5, '#f05709'); g.addColorStop(1, '#e24a00'); cx.fillStyle = g; cx.beginPath(); cx.rect(0, 0, vw, vh); cx.roundRect(L - 7 * s, T - 7 * s, hw + 14 * s, hh + 14 * s, OCO.r * s); cx.fill('evenodd'); if (ida > .8 && entra < .3) { cx.save(); cx.globalAlpha = .3; cx.fillStyle = '#6a1c00'; cx.filter = 'blur(18px)'; if (!oco) cx.globalAlpha = 0; cx.beginPath(); cx.ellipse(X - 10 * s, T + (OCO.h - OCO.y) * s, 330 * s, 20 * s, 0, 0, 7); cx.fill(); cx.restore() } if (oco) cx.drawImage(oco, L - OCO.x * s, T - OCO.y * s, OCO.w * s, OCO.h * s) }
    tCanvas.style.visibility = entra > .15 ? 'visible' : 'hidden'
  }
  if (entra > .15 && tunel) { const v = calmo || parado ? 0 : dt / 1000; vooZ += v * .95; tunel(vooZ + u * 2.4, calmo ? 0 : vooZ * 3.1, fase(entra, .15, .6)) }
}

/* ---------- raio-x do Cue ---------- */
const raio = $('#cue'), rc = $('#raioX'), rx = rc.getContext('2d'), cueImg = $('#cueImg'), mk = document.createElement('canvas'), mx = mk.getContext('2d'); let xis = null, rVis = false, rBox = null, rs = 1, alvo = null, ponta = null, rT = 0, tocou = 0, apaga = 0
const caminho = [[.02, 1.02], [.36, .8], [.5, .3], [.66, .52], [.56, .42], [.46, .66], [.62, .3]]
function medeRaio() { rs = leve() ? .6 : .8; rc.width = raio.clientWidth * rs; rc.height = raio.clientHeight * rs; mk.width = rc.width / 3 | 0; mk.height = rc.height / 3 | 0; const a = raio.getBoundingClientRect(), b = cueImg.getBoundingClientRect(); rBox = [(b.left - a.left) * rs, (b.top - a.top) * rs, b.width * rs, b.height * rs] }
new IntersectionObserver(([e]) => { rVis = e.isIntersecting; if (rVis && !xis) foto('/media/novo/raio-x.webp').then(i => { xis = i }); if (rVis) medeRaio() }, { rootMargin: '25% 0px' }).observe(raio)
const aponta = e => { const a = raio.getBoundingClientRect(); alvo = [(e.clientX - a.left) * rs / 3, (e.clientY - a.top) * rs / 3]; tocou = performance.now() }
raio.addEventListener('pointermove', aponta, { passive: true }); raio.addEventListener('pointerdown', aponta, { passive: true })
function raioX(dt) {
  if (!rVis || !xis || !rBox) return; const W = mk.width, H = mk.height, R = Math.min(W, H * .9) * (cel.matches ? .3 : .27)
  if (parado && !calmo && (!alvo || performance.now() - tocou > 900)) return
  if (calmo) { mx.clearRect(0, 0, W, H); mx.fillStyle = '#000'; mx.beginPath(); mx.rect(W * (cel.matches ? .5 : .62), 0, W, H); mx.fill() } else {
    if (!alvo || performance.now() - tocou > 2600) { rT += dt / 1000; const b = rBox.map(v => v / 3), n = caminho.length - 1, m = rT * .42, i = m < n ? Math.floor(m) : 1 + Math.floor(m - n) % (n - 1), j = m < n ? i + 1 : 1 + (i % (n - 1)), k = suave(m % 1), q = caminho; alvo = [b[0] + b[2] * mix(q[i][0], q[j][0], k), b[1] + b[3] * mix(q[i][1], q[j][1], k)] }
    if (!ponta) ponta = [...alvo]; const f = 1 - Math.pow(.0009, dt / 1000), ox = ponta[0], oy = ponta[1]; ponta[0] += (alvo[0] - ox) * f; ponta[1] += (alvo[1] - oy) * f
    // o rastro some em passos: um apagar fraco demais nunca chega a zero em 8 bits e deixa uma mancha
    if ((apaga += dt) > 45) { mx.globalCompositeOperation = 'destination-out'; mx.fillStyle = `rgba(0,0,0,${clamp(apaga / 520, .08, .3)})`; mx.fillRect(0, 0, W, H); apaga = 0 } mx.globalCompositeOperation = 'source-over'
    const n = Math.max(1, Math.ceil(Math.hypot(ponta[0] - ox, ponta[1] - oy) / (R * .25))); for (let i = 1; i <= n; i++) { const x = mix(ox, ponta[0], i / n), y = mix(oy, ponta[1], i / n), g = mx.createRadialGradient(x, y, R * .55, x, y, R); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); mx.fillStyle = g; mx.fillRect(x - R, y - R, R * 2, R * 2) }
  }
  rx.globalCompositeOperation = 'copy'; rx.imageSmoothingQuality = 'high'; rx.drawImage(mk, 0, 0, rc.width, rc.height); rx.globalCompositeOperation = 'source-in'; if (!raioX.t || raioX.t.width !== rc.width || raioX.t.height !== rc.height) { const t = raioX.t = document.createElement('canvas'); t.width = rc.width; t.height = rc.height; const q = t.getContext('2d'); q.fillStyle = '#000'; q.fillRect(0, 0, t.width, t.height); q.drawImage(xis, ...rBox) } rx.drawImage(raioX.t, 0, 0)
}

/* ---------- grafo: o filme encolhe e vira a última caixa ---------- */
const G = $('#how'), gpin = $('#gpin'), tela = $('#tela'), filme2 = $('#filme2'), fios = $('#fios'), nos = $$('.no'), gTit = $('#how h2'), gP = $('.g-p'); let gR = null, gUlt = -1, gOn = false
function medeG() { tela.style.transform = ''; if (cel.matches || calmo) { for (const e of [gTit, gP, tela, $('#saida'), $('#saida').firstElementChild, ...nos]) e.removeAttribute('style') } const a = gpin.getBoundingClientRect(), q = e => { const r = e.getBoundingClientRect(); return { l: r.left - a.left, t: r.top - a.top, w: r.width, h: r.height } }; nos.forEach(n => { n.style.transform = ''; }); gR = { tela: q(tela), n: nos.map(q), topo: G.offsetTop, h: G.offsetHeight - gpin.offsetHeight }; gUlt = -1
  const [a1, a2, a3, a4] = gR.n, c = cel.matches, P = c ? [[a1.l + a1.w * .3, a1.t + a1.h, a2.l + a2.w * .5, a2.t, '#c98f6b', 1], [a2.l + a2.w, a2.t + a2.h * .5, a3.l, a3.t + a3.h * .5, '#3f93d6', 0], [a3.l + a3.w * .5, a3.t + a3.h, a4.l + a4.w * .75, a4.t, '#ff6a1a', 1]] : [[a1.l + a1.w, a1.t + a1.h * .5, a2.l, a2.t + a2.h * .5, '#c98f6b', 0], [a2.l + a2.w / 2, a2.t + a2.h, a3.l + a3.w / 2, a3.t, '#3f93d6', 1], [a3.l + a3.w, a3.t + a3.h * .5, a4.l, a4.t + a4.h * .6, '#ff6a1a', 0]]
  fios.innerHTML = P.map(([x, y, X, Y, cor, v]) => { const d = v ? `M${x} ${y}C${x} ${mix(y, Y, .5)} ${X} ${mix(y, Y, .5)} ${X} ${Y}` : `M${x} ${y}C${mix(x, X, .5)} ${y} ${mix(x, X, .5)} ${Y} ${X} ${Y}`; return `<path class="fio" d="${d}" stroke="${cor}" pathLength="1" stroke-dashoffset="0"/><path class="luz" d="${d}" pathLength="100"/>` }).join('') }
new IntersectionObserver(([e]) => { gOn = e.isIntersecting; if (gOn) { if (!filme2.src) filme2.src = clipe('lance'); toca(filme2) } else filme2.pause() }, { rootMargin: '20% 0px' }).observe(G)
function grafo(y) {
  if (!gOn || !gR || calmo || cel.matches) return; const u = (y - gR.topo) / gR.h, k = suave(fase(u, .04, .56)); if (u === gUlt) return; gUlt = u; const r = gR.tela, f = Math.max(vw / r.w, innerHeight / r.h) * 1.01, s = mix(1, 1, 0) * Math.exp(mix(Math.log(f), 0, k)), X = mix(vw / 2, r.l + r.w / 2, k), Y = mix(innerHeight / 2, r.t + r.h / 2, k)
  tela.style.transform = `translate(${X - r.w * s / 2 - r.l}px,${Y - r.h * s / 2 - r.t}px) scale(${s})`; tela.style.borderRadius = 10 / s * k + 'px'; const sd = $('#saida'); sd.style.background = k < .985 ? 'transparent' : ''; sd.style.boxShadow = k < .985 ? 'none' : '0 0 0 2px #ff7d33,0 40px 60px -26px rgb(60 40 20/.6)'; sd.firstElementChild.style.opacity = fase(k, .97, 1)
  nos.slice(0, 3).forEach((n, i) => { const e = sai(fase(u, .44 + i * .07, .64 + i * .07)); n.style.opacity = e; n.style.transform = `translateX(${(1 - e) * -70}px)` }); $$('.fio', fios).forEach((p, i) => { p.style.strokeDashoffset = 1 - fase(u, .58 + i * .07, .72 + i * .07) }); $$('.luz', fios).forEach(p => { p.style.opacity = fase(u, .84, .9) }); const h = sai(fase(u, .5, .72)); gTit.style.opacity = gP.style.opacity = h; gTit.style.transform = `translateY(${(1 - h) * 60}px)`
}

/* ---------- telas do app ---------- */
const TELAS = ['home', 'video', 'edited', 'editor', 'upscale', 'agent'].map((n, i) => [n, t[`t${i}a`], t[`t${i}p`]])
const abas = $$('#abas button'), janela = $('#janela'), abaP = $('#abaP')
function aba(i, foco) { abas.forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1 }); if (foco) abas[i].focus(); $('#painel').setAttribute('aria-labelledby', 'ab' + i); abaP.textContent = TELAS[i][2]; let im = $(`img[data-i="${i}"]`, janela); const vai = () => { $$('img', janela).forEach(e => e.classList.toggle('on', e === im)) }; if (im) return vai(); im = new Image(); im.dataset.i = i; im.width = 1440; im.height = 900; im.alt = TELAS[i][1]; im.src = `/media/novo/app-${L}-${TELAS[i][0]}.webp`; janela.append(im); im.decode().catch(() => {}).then(() => { if (abas[i].getAttribute('aria-selected') === 'true') { void im.offsetWidth; vai() } }) }
$('img', janela).dataset.i = 0; abas.forEach((b, i) => { b.addEventListener('click', () => aba(i)); b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); aba((i + d + abas.length) % abas.length, true) } }) })

/* ---------- filme com som, pausa, envio, barra ---------- */
const dlg = $('#cinemaD'), dv = $('video', dlg); $('#verFilme').addEventListener('click', () => { if (!dv.src) dv.src = clipe('filme'); dlg.showModal(); dv.currentTime = 0; dv.play().catch(() => {}) }); $('.fecha', dlg).addEventListener('click', () => dlg.close()); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close() }); dlg.addEventListener('close', () => dv.pause())
$('#pausa').addEventListener('click', e => { parado = !parado; document.documentElement.classList.toggle('parado', parado); e.currentTarget.setAttribute('aria-label', parado ? t.a_go : t.a_stop); if (parado) $$('video').forEach(v => v !== dv && v.pause()); else { if (gOn) toca(filme2); if (pVis) $$('video[src]', pN).forEach(toca) } petPara() })
$('#enviar').addEventListener('click', async e => { const b = e.currentTarget, url = 'https://framesui.org/' + (pt ? 'pt-BR/' : ''); try { if (navigator.share) await navigator.share({ title: 'FramesUI', url }); else { await navigator.clipboard.writeText(url); b.textContent = t.e_copied } } catch {} })
const nav = $('#nav'), SEC = [[$('#topo'), null], [raio, 'tinta', '#e9500a'], [$('#ask'), 'claro', '#120d0a'], [G, 'tinta', '#efece6'], [$('#app'), 'tinta', '#efece6'], [$('#local'), 'claro', '#120d0a'], [$('#download'), 'tinta', '#e9500a']]; let yAnt = 0, tom = ''
function barra(y) {
  const s = SEC.findLast(([e]) => e.offsetTop <= y + 40) || SEC[0]; let t = s[1], f = s[2]; if (!t) { const u = (y - camTopo) / vh; t = u > 1.15 && u < 2.75 ? 'tinta' : 'claro'; f = '' } const c = t + f; if (c !== tom) { tom = c; nav.dataset.tom = t; nav.dataset.fundo = f ? 1 : 0; nav.style.setProperty('--nf', f || 'transparent') }
  if (Math.abs(y - yAnt) > 6) { nav.classList.toggle('some', !!f && y > yAnt && !document.documentElement.matches(':has(#nav :focus-visible)')); yAnt = y }
}

$('#lingua').addEventListener('click', e => { e.currentTarget.hash = location.hash; try { localStorage.setItem('fui-lang', pt ? 'en' : 'pt') } catch {} })

/* ---------- o pedido ao Cue ---------- */
// The boat run is a real one from the app; the other two are example requests over real FramesUI renders, and say so.
const M = '/media/', PED = [
  { fotos: [M + 'cue/boat.webp', pt ? M + 'cue/boat-night.webp' : M + 'cue/boat-night-en.webp', pt ? M + 'cue/boat-cutout.webp' : M + 'cue/boat-cutout-en.webp'], abre: 'a red paper boat on a calm lake, morning light', corte: 2, ms: [0, 1900, 900],
    en: ['Night, then no background', 'make it night, then remove the background', 'I’ll make it night, then remove the background.', ['Relight: Night', 'Remove background'], 'The scene was made night and the background was removed as requested. The paper boat now floats against a black background.', 'A real Cue run in FramesUI: its words, its plan and the pictures it made.'],
    pt: ['Noite e sem fundo', 'deixa de noite e depois tira o fundo', 'Vou mudar a imagem para noite e depois remover o fundo.', ['Trocar a luz: Noite', 'Remover fundo'], 'A imagem foi ajustada para noite e o fundo foi removido, deixando apenas o barco de papel sobre fundo preto.', 'Uma rodada real do Cue no FramesUI: as palavras dele, o plano e as imagens que ele fez.'] },
  { fotos: [M + 'baleia.jpg'], video: [M + 'baleia', M + 'baleia.jpg'], ms: [1700, 2400],
    en: ['A whale that moves', 'a giant whale flying over the clouds at sunrise, then make it move', 'I’ll create the whale above the clouds, then animate it for 5 seconds.', ['Create image', 'Animate'], 'The whale glides through the clouds: 5 seconds at 1280 × 704.', 'Example request. The picture and the clip are real FramesUI renders (Z-Image Turbo and LTX 2.3).'],
    pt: ['Uma baleia que se mexe', 'qero uma baleia gigante voando nas nuvens no nascer do sol e dps faz ela se mexer', 'Vou criar a baleia sobre as nuvens e depois animar por 5 segundos.', ['Criar imagem', 'Animar'], 'A baleia desliza pelas nuvens: 5 segundos em 1280 × 704.', 'Pedido de exemplo. A imagem e o vídeo são renders reais do FramesUI (Z-Image Turbo e LTX 2.3).'] },
  { fotos: [M + 'reel/chuva.jpg'], video: [M + 'reel/chuva-s', M + 'reel/chuva.jpg'], ms: [1700, 2400],
    en: ['Portrait in the rain', 'close-up portrait in neon rain, and make her look at the camera slowly', 'I’ll make the portrait, then animate it: rain in slow motion, a slow turn of the eyes.', ['Create image', 'Animate'], 'Done: she turns her eyes to the camera as the rain falls.', 'Example request. The picture and the clip are real FramesUI renders (Z-Image Turbo and LTX 2.3).'],
    pt: ['Retrato na chuva', 'retrato bem de perto na chuva neon, e faz ela olhar pra câmera devagar', 'Vou fazer o retrato e depois animar: chuva em câmera lenta e um olhar devagar para a câmera.', ['Criar imagem', 'Animar'], 'Pronto: ela vira os olhos para a câmera enquanto a chuva cai.', 'Pedido de exemplo. A imagem e o vídeo são renders reais do FramesUI (Z-Image Turbo e LTX 2.3).'] }
]
const DET = { en: ['from the open image', 'from step 1', 'Z-Image Turbo, 16:9', 'from step 1 · LTX 2.3'], pt: ['a partir da imagem aberta', 'a partir do passo 1', 'Z-Image Turbo, 16:9', 'a partir do passo 1 · LTX 2.3'] }[L]
const pSec = $('#ask'), pF = $('#pedeF'), pS = $('#pedeS'), pN = $('#pedeN'), pD = $('#pedeD'), pP = $('#pedeP'), pO = $('#pedeO'), petB = $('#pet'); let pVez = 0, pVis = false, pI = 0, pet = null, pQuieto = false
const espera = (ms, v) => new Promise((ok, no) => { let falta = ms, a = performance.now(); const f = () => { if (v !== pVez) return no(0); const n = performance.now(); if (pVis && !parado) falta -= n - a; a = n; falta <= 0 ? ok() : setTimeout(f, Math.min(falta, 90)) }; f() })
const olha = (e, k = .5) => { if (pet) { const r = e.getBoundingClientRect(); pet.watch(r.left + r.width * k, r.top + r.height / 2) } }
pP.innerHTML = PED.map(p => `<button type="button" aria-pressed="false">${p[L][0]}</button>`).join(''); const pB = $$('button', pP); pB.forEach((b, i) => b.addEventListener('click', () => pedeAoCue(i)))
function monta(p, w) {
  const n = []; if (p.abre) n.push([p.fotos[0], t.open, p.abre]); w[3].forEach((s, i) => n.push([p.abre ? p.fotos[i + 1] : i ? p.video : p.fotos[0], s, p.abre ? DET[i] : DET[i + 2]]))
  pN.innerHTML = n.map(([f, b, s], i) => `<div class="passo${p.corte === i ? ' corte' : ''}"><div class="foto">${Array.isArray(f) ? `<video muted loop playsinline preload="none" poster="${f[1]}" data-v="${f[0]}"></video>` : `<img src="${f}" alt="" decoding="async">`}</div><b>${b}</b><small>${s}</small></div>`).join(''); return $$('.passo', pN)
}
async function pedeAoCue(i) {
  pI = i; const v = ++pVez, p = PED[i], w = p[L]; pB.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); pO.textContent = w[5]; pF.textContent = ''; pS.textContent = ''; pD.textContent = ''; pD.classList.remove('in'); const ns = monta(p, w); pQuieto = calmo || parado
  if (pQuieto) { pF.textContent = w[1]; pS.textContent = w[2]; pD.textContent = w[4]; pD.classList.add('in'); ns.forEach(n => n.classList.add('in', 'liga', 'pronto')); pet?.mood('happy'); return }
  try {
    pet?.mood('listening'); pF.classList.add('escreve'); await espera(450, v); for (let n = 1; n <= w[1].length; n++) { pF.textContent = w[1].slice(0, n); if (n % 3 === 0) olha(pF, Math.min(.95, n / 60)); await espera(w[1][n - 1] === ' ' ? 34 : 23, v) } pF.classList.remove('escreve')
    pet?.mood('thinking'); await espera(1000, v); for (let n = 2; n <= w[2].length + 1; n += 2) { pS.textContent = w[2].slice(0, n); await espera(15, v) }
    for (let k = 0; k < ns.length; k++) { ns[k].classList.add('in'); if (k) ns[k].classList.add('liga'); if (p.abre && !k) ns[k].classList.add('pronto'); olha(ns[k]); await espera(260, v) } await espera(900, v); pet?.mood('working')
    for (let k = p.abre ? 1 : 0; k < ns.length; k++) { const n = ns[k], ms = p.ms[k]; n.style.setProperty('--ms', ms + 'ms'); n.classList.add('roda'); olha(n); const vd = $('video', n); if (vd) { vd.src = vd.dataset.v + (AV1 ? '.av1.mp4' : '.mp4'); vd.preload = 'auto' } await espera(120, v); n.classList.add('pronto'); await espera(ms, v); n.classList.remove('roda'); if (vd) toca(vd); await espera(260, v) }
    pet?.mood('happy'); pD.textContent = w[4]; pD.classList.add('in'); await espera(6200, v); pedeAoCue((i + 1) % PED.length)
  } catch { pF.classList.remove('escreve') }
}
new IntersectionObserver(([e]) => {
  const antes = pVis; pVis = e.isIntersecting; if (pVis && !petB.dataset.p) { petB.dataset.p = 1; import('/cue.js').then(m => { pet = m.cue(petB); pet.mood('idle'); if (parado) setTimeout(petPara, 1500) }).catch(() => {}) }
  if (pVis && !antes) { if (!pVez || (pQuieto && !parado && !calmo)) pedeAoCue(pI); $$('video[src]', pN).forEach(toca) } else if (!pVis) $$('video', pN).forEach(v => v.pause())
}, { threshold: .18 }).observe(pSec)
// Cue is drawn by his own module: while the page is paused a still copy of his last frame stands in
function petPara() { const c = $('canvas:not(.copia)', petB); $$('.copia', petB).forEach(x => x.remove()); c.style.visibility = ''; if (!parado || !c.width || c.dataset.ready == null) return; const k = document.createElement('canvas'); k.className = 'copia'; k.width = c.width; k.height = c.height; k.dataset.ready = ''; k.getContext('2d').drawImage(c, 0, 0); petB.append(k); c.style.visibility = 'hidden' }
petB.addEventListener('click', () => { pet?.hop(); pet?.mood('happy') }); addEventListener('pointermove', e => { if (pVis && e.pointerType !== 'touch') pet?.point(e.clientX, e.clientY) }, { passive: true })

/* ---------- laço ---------- */
let antes = performance.now(); function quadro(agora) { requestAnimationFrame(quadro); const dt = Math.min(60, agora - antes); antes = agora; const y = scrollY; camera(y, dt, agora); raioX(dt); grafo(y); barra(y) }
const tudo = () => { mede(); medeRaio(); medeG() }; let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (cel.matches && innerWidth === vw) return; tudo() }, 140) }); document.fonts?.ready.then(tudo); $$('.no img').forEach(i => i.addEventListener('load', medeG)); tudo(); requestAnimationFrame(quadro)
window.__pronto = true
