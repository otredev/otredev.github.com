/* =========================================================
   OtreDev — página 404
   Un shader dibuja el agujero negro (img/media/black-hole.jpg) y la
   "sombra" iridiscente de las letras, que se deshace en humo y cae hacia
   él en espiral, sobre las estrellas del hero. Las letras son texto normal del HTML: aquí solo se pinta su resplandor.
   Sin WebGL 2 se ve la imagen fija; con movimiento reducido, un solo cuadro.
   ========================================================= */
;(() => {
  // El enlace al otro idioma guarda la elección (igual que en el resto del sitio)
  document.querySelectorAll("a[hreflang]").forEach((a) =>
    a.addEventListener("click", () => {
      try { localStorage.setItem("otredev-lang", a.hreflang) } catch (e) {}
    }),
  )

  const cv = document.querySelector(".lost__fx")
  const words = [...document.querySelectorAll("[data-pull]")]
  let gl
  try { gl = cv.getContext("webgl2", { antialias: false, alpha: false }) } catch (e) {}
  if (!gl) return

  const FS = `#version 300 es
precision highp float;
uniform sampler2D img, txt, noi;
uniform vec2 res, hole;    // tamaño del canvas y centro del agujero (px)
uniform vec2 sink, from;   // por dónde entra el humo y de dónde sale (en lados de la imagen, desde el centro)
uniform float S, time, on; // lado de la imagen (px), tiempo, entrada (0 a 1)
uniform float gain;        // las letras pequeñas (teléfono) dan menos luz: se compensa
out vec4 frag;

const int N = 48;
const float TAU = 6.2831853;

float hash(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

vec2 noise(vec2 p){
  vec2 i = floor(p), f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  return textureLod(noi, (i + f + 0.5) / 128.0, 0.0).rg;
}
vec2 fbm(vec2 p){ return noise(p) * 0.55 + noise(p * 2.1 + 17.3) * 0.29 + noise(p * 4.3 + 41.7) * 0.16; }

// El disco: su luz gira (dos copias desplazadas que se relevan sin que se note),
// ondula como tras aire caliente y un reflejo suave da la vuelta.
vec3 disk(vec2 q){
  vec2 c = vec2(0.49, 0.503);
  float a = 0.68;                                  // inclinación del disco en la imagen
  mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a));  // a los ejes del disco
  float r = length(q);
  float zone = smoothstep(0.1, 0.24, r);
  q += (fbm(q * 9.0 + vec2(time * 0.22, -time * 0.17)) - 0.5) * 0.016 * zone;
  q *= 1.0 + 0.006 * sin(r * 34.0 - time * 1.1);   // ondas de lente
  vec2 e = R * q;
  vec2 flow = transpose(R) * vec2(-e.y * 3.0, e.x / 3.0) * 0.25 * zone;
  flow *= 1.0 - smoothstep(0.05, 0.1, e.y) * smoothstep(0.36, 0.27, r); // el aro fino de abajo no gira (se vería doble)
  float p0 = fract(time * 0.13), p1 = fract(time * 0.13 + 0.5);
  vec3 A = texture(img, c + q - flow * (p0 - 0.5)).rgb;
  vec3 B = texture(img, c + q - flow * (p1 - 0.5)).rgb;
  vec3 col = mix(A, B, abs(p0 - 0.5) * 2.0);
  float turn = atan(e.y * 3.0, e.x);
  col *= 1.0 + (0.11 + 0.11 * cos(turn - time * 0.7)) * zone;
  vec2 uv = c + q;
  float edge = smoothstep(0.0, 0.16, uv.x) * smoothstep(1.0, 0.84, uv.x) * smoothstep(0.0, 0.1, uv.y) * smoothstep(1.0, 0.9, uv.y);
  return col * edge;
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  vec2 q = (px - hole) / S;
  vec2 d = q - sink;
  float r = max(length(d), 0.001);

  // Humo: cada punto recoge la luz de las letras que pasó por él al caer.
  // La caída acelera cerca del final (r^1.5) y gira en espiral logarítmica.
  float r15 = pow(r, 1.5);
  // Coordenadas que viajan con la caída: el ruido se estira y avanza con el humo
  vec2 n = normalize(from - sink);
  float lane = atan(n.x * d.y - n.y * d.x, dot(n, d)) + 0.42 * log(r);
  vec2 c = vec2(r15 * 5.0 + time * 0.55, lane * 3.6);
  vec2 w1 = fbm(c) - 0.5;
  vec2 w2 = fbm(c * 2.2 + w1 * 3.2 + vec2(time * 0.12, 9.0)) - 0.5;
  vec2 warp = w1 * 0.4 + w2 * 0.26;
  float puff = smoothstep(0.3, 0.72, fbm(c * 1.5 + w2 * 3.4 + 23.0).x); // jirones y huecos

  float j = hash(gl_FragCoord.xy);
  vec3 glow = vec3(0.0);
  for (int i = 0; i < N; i++) {
    float u = (float(i) + j) / float(N);
    float back = u * u * 1.7;                      // más muestras junto a las letras
    float k = pow(r15 + back, 0.6666667) / r;      // cuánto más lejos estaba
    float a = -0.42 * log(k);
    float loose = smoothstep(0.0, 0.55, u);        // cuanto más lejos de la letra, más se deshace
    vec2 s = sink + mat2(cos(a), sin(a), -sin(a), cos(a)) * d * k + warp * loose;
    vec2 uv = (hole + s * S) / res;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) continue;
    float ink = textureLod(txt, uv, 1.0 + loose * 3.6).r;
    float body = mix(0.55, puff * 1.7, loose);
    // azul → violeta → coral → ámbar → blanco frío, como la luz del disco
    float h = u * 1.3 - time * 0.06 + s.x * 0.5 + s.y * 1.4 + w1.y * 0.5;
    vec3 hue = vec3(0.6, 0.5, 0.62) + vec3(0.4, 0.36, 0.38) * cos(TAU * (h - vec3(0.52, 0.84, 0.1)));
    hue = mix(hue * hue, vec3(0.62, 0.66, 0.78), 0.22 + 0.2 * loose); // palidece: fantasmal
    glow += ink * hue * body * (1.0 - u * u) * (0.35 + u);
  }
  float hr = length(q);
  glow *= 17.0 * gain / float(N) * smoothstep(0.14, 0.27, hr) * smoothstep(0.0, 0.12, r) * on;
  glow = 1.0 - exp(-glow);

  vec3 hot = disk(q) * smoothstep(0.0, 1.0, on + 0.35);
  vec3 col = vec3(0.0392, 0.0392, 0.0471) * smoothstep(0.1, 0.26, hr);
  col += hot + glow * (1.0 - 0.6 * dot(hot, vec3(0.333)));
  frag = vec4(col + (j - 0.5) / 160.0, 1.0);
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
  const STAR_FS = `#version 300 es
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
  const dots = program(STAR_VS, STAR_FS)
  if (!sky || !dots) return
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

  // Copia de las letras (misma fuente y posición que en la página) para el shader
  const ink = document.createElement("canvas")
  const ctx = ink.getContext("2d")
  function drawInk(w, h) {
    const k = 0.75
    ink.width = Math.round(w * k)
    ink.height = Math.round(h * k)
    ctx.fillStyle = "#000"
    ctx.fillRect(0, 0, ink.width, ink.height)
    ctx.setTransform(k, 0, 0, k, 0, 0)
    ctx.fillStyle = "#fff"
    const box = cv.getBoundingClientRect()
    for (const el of words) {
      const st = getComputedStyle(el)
      ctx.font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`
      if ("letterSpacing" in ctx) ctx.letterSpacing = st.letterSpacing === "normal" ? "0px" : st.letterSpacing
      const node = el.firstChild
      for (const m of node.data.matchAll(/\S+/g)) {
        const range = document.createRange()
        range.setStart(node, m.index)
        range.setEnd(node, m.index + m[0].length)
        const r = range.getBoundingClientRect()
        const f = ctx.measureText(m[0])
        ctx.fillText(m[0], r.left - box.left, r.top - box.top + (r.height + f.fontBoundingBoxAscent - f.fontBoundingBoxDescent) / 2)
      }
    }
    gl.activeTexture(gl.TEXTURE1)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, ink)
    gl.generateMipmap(gl.TEXTURE_2D)
  }

  function resize() {
    const w = cv.clientWidth, h = cv.clientHeight
    if (!w || !h) return
    // Todo es luz difusa: no hace falta más resolución, y así va fluido en el teléfono
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
    cv.width = Math.round(w * dpr)
    cv.height = Math.round(h * dpr)
    gl.viewport(0, 0, cv.width, cv.height)
    // El CSS decide dónde va el agujero (.lost__hole) y por dónde entra el humo (--sink-x, --sink-y)
    const el = document.querySelector(".lost__hole"), st = getComputedStyle(el)
    const o = cv.getBoundingClientRect(), b = el.getBoundingClientRect(), t = words[0].getBoundingClientRect()
    const x = b.left - o.left + b.width * 0.49, y = b.top - o.top + b.height * 0.503
    for (const { p, u } of [sky, dots]) {
      gl.useProgram(p)
      gl.uniform1f(u.S, b.width * dpr)
      gl.uniform2f(u.hole, x * dpr, y * dpr)
    }
    gl.uniform2f(dots.u.size, w, h)
    gl.uniform1f(dots.u.dpr, dpr)
    gl.useProgram(sky.p)
    gl.uniform2f(sky.u.res, cv.width, cv.height)
    gl.uniform2f(sky.u.sink, parseFloat(st.getPropertyValue("--sink-x")) || 0, parseFloat(st.getPropertyValue("--sink-y")) || 0)
    gl.uniform2f(sky.u.from, (t.left + t.width / 2 - o.left - x) / b.width, (t.top + t.height / 2 - o.top - y) / b.width)
    gl.uniform1f(sky.u.gain, Math.min(2.2, Math.max(1, (b.width / t.height / 3.8) ** 2 * 1.25)))
    seedStars(w, h)
    drawInk(w, h)
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  let raf = 0, clock = 3, last = 0, on = reduce ? 1 : 0
  const draw = () => {
    for (const { p, u, vao } of [sky, dots]) {
      gl.useProgram(p)
      gl.bindVertexArray(vao)
      gl.uniform1f(u.time, clock)
      gl.uniform1f(u.on, on * on * (3 - 2 * on))
      if (p === sky.p) gl.drawArrays(gl.TRIANGLES, 0, 3)
      else {
        gl.enable(gl.BLEND)
        gl.drawArrays(gl.POINTS, 0, stars)
        gl.disable(gl.BLEND)
      }
    }
  }
  const loop = (ms) => {
    const dt = last ? Math.min(0.05, (ms - last) / 1000) : 0
    last = ms
    clock += dt
    on = Math.min(1, on + dt / 1.8)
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
