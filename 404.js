/* =========================================================
   OtreDev — página 404
   El agujero negro (img/media/black-hole.jpg) es el "0" del 404. Un
   shader dibuja el disco girando y los dos 4 doblados por su gravedad;
   de los 4 se desprende polvo de luz que orbita y se une al disco, sobre
   las estrellas del hero. El HTML decide tamaños y posiciones.
   Sin WebGL 2 quedan los 4 normales y la imagen fija; con movimiento
   reducido, un solo cuadro.
   ========================================================= */
;(() => {
  // El otro idioma se pone aquí mismo, sin salir de la página ni reiniciar el agujero negro.
  // La elección se guarda y se respeta al llegar, igual que en el resto del sitio.
  const KEY = "otredev-lang"
  const alt = document.querySelector(".lost__lang")
  const texts = JSON.parse(document.querySelector("#lostTexts").textContent)
  function setLang(l) {
    const other = l === "es" ? "en" : "es", home = l === "es" ? "/es/" : "/"
    document.documentElement.lang = l
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = texts[l][el.dataset.i18n]))
    document.querySelectorAll(".brand, .lost__main .btn").forEach((a) => (a.href = home))
    alt.href = other === "es" ? "/es/404" : "/404"
    alt.hreflang = alt.lang = other
    alt.textContent = texts[other].name
    window.dispatchEvent(new Event("resize")) // el texto puede ocupar otra altura
  }
  alt.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return
    e.preventDefault()
    const l = alt.hreflang
    try { localStorage.setItem(KEY, l) } catch (err) {}
    setLang(l)
  })
  let saved = null
  try { saved = localStorage.getItem(KEY) } catch (e) {}
  if (saved !== document.documentElement.lang && Object.hasOwn(texts, saved)) setLang(saved)

  const cv = document.querySelector(".lost__fx")
  const hole = document.querySelector(".lost__hole")
  const fours = [...document.querySelectorAll("[data-four]")]
  let gl
  try { gl = cv.getContext("webgl2", { antialias: false, alpha: false }) } catch (e) {}
  if (!gl) return

  // Gravedad sobre los 4: de qué punto viene la luz que se ve en q (en lados de la imagen,
  // desde el centro). La misma cuenta en el shader y aquí, para que el polvo salga del borde visible.
  const PULL = 0.0042, TWIST = 0.0036
  const BEND = `
vec2 bend(vec2 q, float k){
  float r = max(length(q), 0.05), f = 1.0 / (r * r * r);
  float a = -${TWIST} * f * k;
  return mat2(cos(a), sin(a), -sin(a), cos(a)) * q * (1.0 + ${PULL} * f * k);
}`
  function bend(x, y) {
    const r = Math.max(Math.hypot(x, y), 0.05), f = 1 / (r * r * r), a = -TWIST * f, k = 1 + PULL * f
    return [(Math.cos(a) * x - Math.sin(a) * y) * k, (Math.sin(a) * x + Math.cos(a) * y) * k]
  }

  const TILT = 0.68, FLAT = 0.33 // inclinación y achatado del disco en la imagen

  const FS = `#version 300 es
precision highp float;
uniform sampler2D img, txt, noi;
uniform vec2 res, hole;    // tamaño del canvas y centro del agujero (px)
uniform float S, time, on; // lado de la imagen (px), tiempo, entrada (0 a 1)
out vec4 frag;

float hash(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

vec2 noise(vec2 p){
  vec2 i = floor(p), f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  return textureLod(noi, (i + f + 0.5) / 128.0, 0.0).rg;
}
vec2 fbm(vec2 p){ return noise(p) * 0.55 + noise(p * 2.1 + 17.3) * 0.29 + noise(p * 4.3 + 41.7) * 0.16; }
${BEND}

// El disco: su luz gira (dos copias desplazadas que se relevan sin que se note),
// ondula como tras aire caliente y lleva vetas que lo hacen menos blanco.
vec3 disk(vec2 q){
  vec2 c = vec2(0.49, 0.503);
  mat2 R = mat2(cos(${TILT}), -sin(${TILT}), sin(${TILT}), cos(${TILT}));
  float r = length(q);
  float zone = smoothstep(0.1, 0.24, r);
  q += (fbm(q * 9.0 + vec2(time * 0.22, -time * 0.17)) - 0.5) * 0.014 * zone;
  vec2 e = R * q;
  vec2 flow = transpose(R) * vec2(-e.y / ${FLAT}, e.x * ${FLAT}) * 0.25 * zone;
  flow *= 1.0 - smoothstep(0.05, 0.1, e.y) * smoothstep(0.36, 0.27, r); // el aro fino de abajo no gira (se vería doble)
  float p0 = fract(time * 0.13), p1 = fract(time * 0.13 + 0.5);
  vec3 A = texture(img, c + q - flow * (p0 - 0.5)).rgb;
  vec3 B = texture(img, c + q - flow * (p1 - 0.5)).rgb;
  vec3 col = mix(A, B, abs(p0 - 0.5) * 2.0);

  // vetas en órbita, solo donde la imagen está quemada
  vec2 o = vec2(e.x, e.y / ${FLAT});
  float rho = length(o), turn = atan(o.y, o.x) - time * 0.45;
  vec2 v = fbm(vec2(rho * 30.0 + 1.6 * cos(turn), 1.6 * sin(turn) + rho * 4.0));
  float white = smoothstep(0.55, 1.0, min(col.r, min(col.g, col.b)));
  vec3 tint = 0.62 + 0.38 * cos(6.2831853 * (v.y * 1.5 + rho * 1.2 + vec3(0.0, 0.16, 0.36)));
  col *= mix(vec3(1.0), mix(vec3(0.98), tint, 0.3) * (0.8 + 0.36 * smoothstep(0.3, 0.65, v.x)), white * 0.8);
  float l = dot(col, vec3(0.3, 0.55, 0.15));
  col = max(mix(vec3(l), col, 1.3), 0.0) * 0.96;

  vec2 uv = c + q;
  float edge = smoothstep(0.0, 0.16, uv.x) * smoothstep(1.0, 0.84, uv.x) * smoothstep(0.0, 0.1, uv.y) * smoothstep(1.0, 0.9, uv.y);
  return col * edge;
}

float ink(vec2 q, float k){ return texture(txt, (hole + bend(q, k) * S) / res).r; }

void main(){
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  vec2 q = (px - hole) / S;
  float r = length(q);
  float near = smoothstep(0.55, 0.28, r);

  // Los 4: doblados, con el RGB separándose solo en los bordes cercanos al agujero
  vec3 four = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float k = float(i) / 5.0;                      // de rojo a azul, como un prisma
    vec3 band = max(vec3(1.0 - k * 2.0, 1.0 - abs(k * 2.0 - 1.0), k * 2.0 - 1.0), 0.0);
    four += band * ink(q, on * (1.0 + (k - 0.5) * 0.42 * near));
  }
  four = min(four / vec3(1.8, 2.4, 1.8), 1.0);
  // y deshaciéndose en grano que se va hacia él
  vec2 g = q * S / 2.2 / max(1.0, S / 700.0) ;
  float grain = noise(g + normalize(q) * time * 5.0).x * 0.55 + noise(g * 0.31 + normalize(q) * time * 1.6).x * 0.45;
  four *= mix(1.0, smoothstep(0.34, 0.56, grain + 0.5 * smoothstep(0.24, 0.42, r)), on * near) * smoothstep(0.2, 0.27, r);

  vec3 hot = disk(q) * smoothstep(0.0, 1.0, on + 0.35);
  float cover = smoothstep(0.02, 0.6, max(hot.r, max(hot.g, hot.b)));
  vec3 col = vec3(0.0392, 0.0392, 0.0471) * smoothstep(0.1, 0.26, r) + four;
  col = col * (1.0 - cover) + hot;
  frag = vec4(col + (hash(gl_FragCoord.xy) - 0.5) / 200.0, 1.0);
}`

  // Polvo: cada grano sale de un 4, cae acelerando y termina girando en el plano del disco.
  // Es una línea entre dónde está y dónde estaba un instante antes: quieto es un punto, rápido un hilo.
  const DUST_VS = `#version 300 es
in vec4 grain; // salida (en lados de la imagen, desde el centro), fase, azar
in float tail;
uniform vec2 res, hole;
uniform float S, time, on, dpr;
out vec3 light;

vec2 path(float t, float rnd){
  mat2 R = mat2(cos(${TILT}), -sin(${TILT}), sin(${TILT}), cos(${TILT}));
  vec2 e = R * grain.xy;
  float fall = pow(t, 2.1);
  float end = mix(0.27, 0.46, rnd * rnd);
  float rho = mix(length(e), end, smoothstep(0.0, 1.0, min(fall * 1.9, 1.0)));
  // gira más cuanto más cerca, y al llegar sigue en órbita
  float phi = atan(e.y, e.x) + 0.9 * log(max(length(e), end) / rho) + smoothstep(0.35, 1.0, t) * mix(1.2, 2.8, rnd);
  float flat_ = mix(1.0, ${FLAT}, smoothstep(0.02, 0.5, fall));
  vec2 q = transpose(R) * vec2(cos(phi) * rho, sin(phi) * rho * flat_);
  // al soltarse, cada grano flota un poco por su cuenta
  float w = rnd * 40.0 + t * 7.0;
  return q + vec2(sin(w), cos(w * 1.3)) * 0.022 * t * (1.0 - t) * (0.3 + rnd);
}

void main(){
  float rnd = fract(grain.w * 7.31);
  float t = fract(grain.z + time * mix(0.07, 0.13, grain.w));
  vec2 q = path(max(t - tail * 0.03, 0.0), rnd);
  vec2 p = (hole + q * S) / res;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
  gl_PointSize = max(1.0, mix(0.8, 1.5, step(0.95, rnd)) * dpr);
  float a = smoothstep(0.0, 0.08, t) * smoothstep(0.95, 0.5, t) * smoothstep(0.13, 0.19, length(q));
  // blanco al salir; al caer toma el azul, coral o ámbar del disco
  vec3 c = rnd < 0.4 ? vec3(0.42, 0.62, 1.0) : rnd < 0.7 ? vec3(1.0, 0.46, 0.44) : vec3(1.0, 0.76, 0.36);
  light = mix(vec3(1.0), c, smoothstep(0.1, 0.55, t)) * a * mix(0.08, 0.5, grain.w * grain.w) * (1.0 - tail) * on;
}`

  // Las mismas estrellas del hero (setupOrbit en script.js): mismo reparto, colores,
  // parpadeo y deriva. Aquí, además, el agujero curva su luz y las aparta de su sombra.
  const STAR_VS = `#version 300 es
in vec4 star;  // x, y (px), cercanía, fase
in vec3 tint;
uniform vec2 size, hole, flow;
uniform float S, time, dpr, on;
out vec3 light;
void main(){
  vec2 p = mod(star.xy + flow * star.z * 7.0 * time + 2.0, size + 4.0) - 2.0;
  vec2 d = p - hole / dpr;
  float s = S / dpr, r = max(length(d), 0.001), E = 0.17 * s;
  p = hole / dpr + d / r * (r + sqrt(r * r + 4.0 * E * E * exp(-r / s))) * 0.5;
  gl_Position = vec4(p.x / size.x * 2.0 - 1.0, 1.0 - p.y / size.y * 2.0, 0.0, 1.0);
  gl_PointSize = max(1.0, (star.z > 0.85 ? 1.6 : 1.0) * dpr);
  light = tint * star.z * (0.55 + 0.45 * sin(time * 1.7 + star.w)) * 0.85 * on;
}`
  const DOT_FS = `#version 300 es
precision mediump float;
in vec3 light;
out vec4 frag;
void main(){ frag = vec4(light, 1.0); }`

  const compile = (type, src) => {
    const sh = gl.createShader(type)
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh
    console.warn(gl.getShaderInfoLog(sh))
    return null
  }
  const program = (vsrc, fsrc) => {
    const vs = compile(gl.VERTEX_SHADER, vsrc), fs = compile(gl.FRAGMENT_SHADER, fsrc)
    if (!vs || !fs) return null
    const p = gl.createProgram()
    gl.attachShader(p, vs)
    gl.attachShader(p, fs)
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null
    const u = {}
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const { name } = gl.getActiveUniform(p, i)
      u[name] = gl.getUniformLocation(p, name)
    }
    return { p, u, vao: gl.createVertexArray() }
  }
  const attribute = (prog, name, size, data) => {
    const loc = gl.getAttribLocation(prog.p, name)
    gl.bindVertexArray(prog.vao)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0)
  }
  const sky = program("#version 300 es\nin vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }", FS)
  const dots = program(STAR_VS, DOT_FS)
  const dust = program(DUST_VS, DOT_FS)
  if (!sky || !dots || !dust) return
  attribute(sky, "p", 2, new Float32Array([-1, -1, 3, -1, -1, 3]))
  gl.useProgram(sky.p)
  gl.uniform1i(sky.u.img, 0)
  gl.uniform1i(sky.u.txt, 1)
  gl.uniform1i(sky.u.noi, 2)
  gl.useProgram(dots.p)
  gl.uniform2f(dots.u.flow, -0.7947, 0.6069) // opuesto al viaje del Sol en el hero
  gl.blendFunc(gl.ONE, gl.ONE)

  let stars = 0
  function seedStars(w, h) {
    stars = Math.round(Math.min(1400, (w * h) / 900))
    let seed = 20261220
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296)
    const pos = [], tint = []
    for (let i = 0; i < stars; i++) {
      const r = rnd()
      pos.push(rnd() * w, rnd() * h, 0.2 + Math.pow(rnd(), 2) * 0.8, rnd() * Math.PI * 2)
      tint.push(...(r > 0.93 ? [0.996, 0.792, 0.341] : r < 0.06 ? [0.631, 0.71, 0.996] : [1, 1, 1]))
    }
    attribute(dots, "star", 4, new Float32Array(pos))
    attribute(dots, "tint", 3, new Float32Array(tint))
  }

  const texture = (unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    for (const [k, v] of [["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"], ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]])
      gl.texParameteri(gl.TEXTURE_2D, gl["TEXTURE_" + k], gl[v])
  }
  texture(0)
  texture(1)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  texture(2)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 128, 128, 0, gl.RGBA, gl.UNSIGNED_BYTE, Uint8Array.from({ length: 128 * 128 * 4 }, () => Math.random() * 256))

  // Copia de los 4 (misma fuente y posición que en la página) para el shader
  const ink = document.createElement("canvas")
  const ctx = ink.getContext("2d", { willReadFrequently: true })
  let grains = 0
  function drawFours(dpr, cx, cy, S) {
    ink.width = cv.width
    ink.height = cv.height
    ctx.fillStyle = "#000"
    ctx.fillRect(0, 0, ink.width, ink.height)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = "#fff"
    const o = cv.getBoundingClientRect(), from = []
    for (const el of fours) {
      const st = getComputedStyle(el), r = el.getBoundingClientRect()
      ctx.font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`
      const m = ctx.measureText("4")
      const x = r.left - o.left, y = r.top - o.top + (r.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2
      ctx.fillText("4", x, y)
      from.push([x, y - m.actualBoundingBoxAscent, r.width, m.actualBoundingBoxAscent])
    }
    gl.activeTexture(gl.TEXTURE1)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, ink)
    gl.generateMipmap(gl.TEXTURE_2D)

    // De dónde sale cada grano: de cualquier punto de los 4, sobre todo del lado del agujero
    const want = Math.round(Math.min(26000, Math.max(9000, S * 48)))
    const data = [], tail = []
    const boxes = from.map(([x, y, w, h]) => {
      const X = Math.max(0, Math.round(x * dpr)), Y = Math.max(0, Math.round(y * dpr))
      const W = Math.max(1, Math.round(w * dpr)), H = Math.max(1, Math.round(h * dpr))
      return { x, y, w, h, W, H, px: ctx.getImageData(X, Y, W, H).data }
    })
    for (let i = 0, tries = 0; i < want && tries < want * 60; tries++) {
      const b = boxes[tries % 2], a = Math.random(), c = Math.random()
      if (b.px[(Math.floor(c * b.H) * b.W + Math.floor(a * b.W)) * 4] < 128) continue
      const sx = (b.x + a * b.w - cx) / S, sy = (b.y + c * b.h - cy) / S
      if (Math.random() > Math.exp(-Math.max(0, Math.hypot(sx, sy) - 0.27) * 11)) continue
      // punto ya doblado: se invierte bend() por aproximaciones
      let qx = sx, qy = sy
      for (let n = 0; n < 8; n++) {
        const [ux, uy] = bend(qx, qy)
        qx += (sx - ux) * 0.7
        qy += (sy - uy) * 0.7
      }
      const phase = Math.random(), rnd = Math.random()
      data.push(qx, qy, phase, rnd, qx, qy, phase, rnd)
      tail.push(0, 1)
      i++
    }
    grains = tail.length
    attribute(dust, "grain", 4, new Float32Array(data))
    attribute(dust, "tail", 1, new Float32Array(tail))
  }

  function resize() {
    const w = cv.clientWidth, h = cv.clientHeight
    if (!w || !h) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    cv.width = Math.round(w * dpr)
    cv.height = Math.round(h * dpr)
    gl.viewport(0, 0, cv.width, cv.height)
    const o = cv.getBoundingClientRect(), b = hole.getBoundingClientRect()
    const x = b.left - o.left + b.width * 0.49, y = b.top - o.top + b.height * 0.503
    for (const { p, u } of [sky, dots, dust]) {
      gl.useProgram(p)
      gl.uniform1f(u.S, b.width * dpr)
      gl.uniform2f(u.hole, x * dpr, y * dpr)
      if (u.res) gl.uniform2f(u.res, cv.width, cv.height)
      if (u.dpr) gl.uniform1f(u.dpr, dpr)
    }
    gl.useProgram(dots.p)
    gl.uniform2f(dots.u.size, w, h)
    seedStars(w, h)
    drawFours(dpr, x, y, b.width)
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  let raf = 0, clock = 3, last = 0, on = reduce ? 1 : 0
  const draw = () => {
    for (const prog of [sky, dots, dust]) {
      const { p, u, vao } = prog
      gl.useProgram(p)
      gl.bindVertexArray(vao)
      gl.uniform1f(u.time, clock)
      gl.uniform1f(u.on, on * on * (3 - 2 * on))
      if (prog === sky) {
        gl.disable(gl.BLEND)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
        gl.enable(gl.BLEND)
      } else if (prog === dots) gl.drawArrays(gl.POINTS, 0, stars)
      else {
        gl.drawArrays(gl.LINES, 0, grains)
        gl.drawArrays(gl.POINTS, 0, grains)
      }
    }
  }
  const loop = (ms) => {
    const dt = last ? Math.min(0.05, (ms - last) / 1000) : 0
    last = ms
    clock += dt
    on = Math.min(1, on + dt / 2.4)
    draw()
    raf = requestAnimationFrame(loop)
  }
  const play = () => { if (!raf && !reduce && !document.hidden) { last = 0; raf = requestAnimationFrame(loop) } }
  const stop = () => { cancelAnimationFrame(raf); raf = 0 }

  const pic = new Image()
  pic.onload = async () => {
    try { await document.fonts.ready } catch (e) {}
    gl.activeTexture(gl.TEXTURE0)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pic)
    resize()
    draw()
    document.body.classList.add("is-live")
    window.addEventListener("resize", () => { resize(); draw() })
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()))
    cv.addEventListener("webglcontextlost", () => { stop(); document.body.classList.remove("is-live") })
    play()
  }
  pic.src = "/img/media/black-hole.jpg"
})()
