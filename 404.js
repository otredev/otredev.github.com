/* =========================================================
   OtreDev — página 404
   Un shader dibuja el agujero negro (img/media/black-hole.jpg) y la
   "sombra" iridiscente de las letras cayendo hacia él en espiral. Las
   letras son texto normal del HTML: aquí solo se pinta su resplandor.
   Sin WebGL se ve la imagen fija; con movimiento reducido, un solo cuadro.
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
  try { gl = cv.getContext("webgl", { antialias: false, alpha: false }) } catch (e) {}
  if (!gl) return

  const FS = `
precision highp float;
uniform sampler2D img, txt;
uniform vec2 res, hole;   // tamaño del canvas y centro del agujero (px)
uniform float S, time, on; // lado de la imagen (px), tiempo, entrada (0 a 1)

const int N = 60;
const float TAU = 6.2831853;

float hash(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

// Luz del disco girando: dos copias desplazadas que se relevan sin que se note el salto
vec3 disk(vec2 q){
  vec2 c = vec2(0.49, 0.503);
  float a = 0.68;                                  // inclinación del disco en la imagen
  mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a));  // a los ejes del disco
  vec2 e = R * q;
  vec2 tang = vec2(-e.y * 3.0, e.x / 3.0);
  tang = vec2(tang.x * R[0][0] + tang.y * R[0][1], tang.x * R[1][0] + tang.y * R[1][1]);
  float r = length(q);
  vec2 flow = tang * 0.16 * smoothstep(0.12, 0.3, r);
  float p0 = fract(time * 0.16), p1 = fract(time * 0.16 + 0.5);
  vec3 A = texture2D(img, c + q - flow * (p0 - 0.5)).rgb;
  vec3 B = texture2D(img, c + q - flow * (p1 - 0.5)).rgb;
  vec3 col = mix(A, B, abs(p0 - 0.5) * 2.0);
  vec2 uv = c + q;
  float edge = smoothstep(0.0, 0.16, uv.x) * smoothstep(1.0, 0.84, uv.x) * smoothstep(0.0, 0.1, uv.y) * smoothstep(1.0, 0.9, uv.y);
  return col * edge;
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y);
  vec2 q = (px - hole) / S;
  float r = max(length(q), 0.001);

  // Sombras: cada punto recoge la luz de las letras que pasó por él al caer.
  // La caída acelera cerca del agujero (r^1.5) y gira en espiral logarítmica.
  float r15 = pow(r, 1.5);
  float j = hash(gl_FragCoord.xy);
  vec3 glow = vec3(0.0);
  for (int i = 0; i < N; i++) {
    float u = (float(i) + j) / float(N);
    float back = u * u * 1.7;                      // más muestras junto a las letras
    float k = pow(r15 + back, 0.6666667) / r;      // cuánto más lejos estaba
    float a = -0.42 * log(k);
    vec2 s = mat2(cos(a), sin(a), -sin(a), cos(a)) * q * k;
    vec2 uv = (hole + s * S) / res;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) continue;
    float ink = texture2D(txt, uv).r;
    float wave = 0.5 + 0.5 * sin(TAU * (u * 2.6 - time * 0.34) + s.y * 9.0); // pulsos que viajan hacia el agujero
    // azul → violeta → coral → ámbar → blanco frío, como la luz del disco
    float h = u * 1.5 - time * 0.07 + s.x * 0.55 + s.y * 1.6;
    vec3 hue = vec3(0.6, 0.5, 0.62) + vec3(0.4, 0.36, 0.38) * cos(TAU * (h - vec3(0.52, 0.84, 0.1)));
    hue *= hue;
    glow += ink * hue * (0.25 + 0.75 * wave * wave) * (1.0 - u * u) * (0.35 + u);
  }
  glow *= 22.0 / float(N) * smoothstep(0.14, 0.3, r) * on;
  glow = 1.0 - exp(-glow);

  vec3 hot = disk(q) * mix(0.0, 1.0 + 0.06 * sin(time * 1.1), smoothstep(0.0, 1.0, on + 0.35));
  vec3 col = vec3(0.0196, 0.0196, 0.0235) * smoothstep(0.12, 0.3, r);
  col += hot + glow * (1.0 - 0.6 * dot(hot, vec3(0.333)));
  gl_FragColor = vec4(col + (j - 0.5) / 160.0, 1.0);
}`

  const compile = (type, src) => {
    const sh = gl.createShader(type)
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh
    console.warn(gl.getShaderInfoLog(sh))
    return null
  }
  const vs = compile(gl.VERTEX_SHADER, "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }")
  const fs = compile(gl.FRAGMENT_SHADER, FS)
  if (!vs || !fs) return
  const prog = gl.createProgram()
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.bindAttribLocation(prog, 0, "p")
  gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0)
  const U = (n) => gl.getUniformLocation(prog, n)
  const u = { res: U("res"), hole: U("hole"), S: U("S"), time: U("time"), on: U("on") }
  gl.uniform1i(U("img"), 0)
  gl.uniform1i(U("txt"), 1)

  const texture = (unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    for (const [k, v] of [["MIN_FILTER", "LINEAR"], ["MAG_FILTER", "LINEAR"], ["WRAP_S", "CLAMP_TO_EDGE"], ["WRAP_T", "CLAMP_TO_EDGE"]])
      gl.texParameteri(gl.TEXTURE_2D, gl["TEXTURE_" + k], gl[v])
  }
  texture(0)
  texture(1)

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
  }

  function resize() {
    const w = cv.clientWidth, h = cv.clientHeight
    if (!w || !h) return
    // Todo es luz difusa: no hace falta más resolución, y así va fluido en el teléfono
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
    cv.width = Math.round(w * dpr)
    cv.height = Math.round(h * dpr)
    gl.viewport(0, 0, cv.width, cv.height)
    // El CSS decide dónde va el agujero (.lost__hole): el shader lo copia
    const o = cv.getBoundingClientRect(), b = document.querySelector(".lost__hole").getBoundingClientRect()
    gl.uniform2f(u.res, cv.width, cv.height)
    gl.uniform1f(u.S, b.width * dpr)
    gl.uniform2f(u.hole, (b.left - o.left + b.width * 0.49) * dpr, (b.top - o.top + b.height * 0.503) * dpr)
    drawInk(w, h)
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  let raf = 0, clock = 3, last = 0, on = reduce ? 1 : 0
  const draw = () => {
    gl.uniform1f(u.time, clock)
    gl.uniform1f(u.on, on * on * (3 - 2 * on))
    gl.drawArrays(gl.TRIANGLES, 0, 3)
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
