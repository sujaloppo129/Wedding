export function mountOpening() {
  const $ = (q) => document.querySelector(q),
    all = (q) => document.querySelectorAll(q)
  const main = $('main'),
    reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let deferred
  // Envelope choreography. The two sides turn on the same crease, and the
  // invitation stays behind the front pocket until the envelope clears it.
  const cover = $('#cover'),
    opener = $('#open')
  let opening = false,
    finished = false,
    guard
  const motion = []
  function enter() {
    if (finished) return
    finished = true
    clearTimeout(guard)
    finishCurtain()
    skipButton.hidden = true
    cover.hidden = true
    main.hidden = false
    main.inert = false
    main.classList.add('enhanced')
    window.dispatchEvent(new Event('resize'))
    motion.forEach((a) => a.cancel())
    scrollTo(0, 0)
    $('#hero h1').focus({ preventScroll: true })
  }
  // Opening drapes · layered fabric, a moving rail and a free lower hem.
  const curtain = $('#curtain'),
    skipButton = $('#skip')
  let curtainFrame,
    cloth,
    curtainDone = false,
    curtainGuard
  const clamp = (x) => Math.min(1, Math.max(0, x))
  function smooth(x) {
    x = clamp(x)
    return x * x * (3 - 2 * x)
  }
  // Gold zari border and scattered tone-on-tone floral motifs, drawn in cloth space.
  function wovenBorder(aspect) {
    const tile = document.createElement('canvas')
    tile.width = 1024
    tile.height = 2048
    const c = tile.getContext('2d'),
      w = tile.width,
      h = tile.height
    const band = Math.max(36, Math.min(115, 48 / aspect))
    const left = w - band
    c.fillStyle = '#000'
    c.fillRect(0, 0, w, h)
    c.strokeStyle = '#bfbfbf'
    for (const [x, width] of [
      [0.01, 0.025],
      [0.08, 0.012],
      [0.17, 0.024],
      [0.82, 0.024],
      [0.9, 0.012],
      [0.965, 0.036],
    ]) {
      c.fillRect(left + x * band, 0, width * band, h)
      c.lineWidth = width * band
      c.beginPath()
      c.moveTo(left + x * band, 0)
      c.lineTo(left + x * band, h)
      c.stroke()
    }
    const lotus = new Path2D(
      'M0 18C-15 5 -11 -12 0 -26C11 -12 15 5 0 18ZM0 18Q-23 14 -23 -13Q-10 -9 0 18Q10 -9 23 -13Q23 14 0 18ZM0 18Q-25 25 -33 3Q-19 2 0 18Q19 2 33 3Q25 25 0 18Z',
    )
    const leaves = new Path2D('M0 19Q-1 39 16 45Q2 28 0 19Q-8 36 -17 38Q-19 29 0 19ZM0 19L0 53')
    const sprig = (x, y, sx, sy, color) => {
      c.save()
      c.translate(x, y)
      c.scale(sx, sy)
      c.lineWidth = 2.3
      c.strokeStyle = color
      c.stroke(lotus)
      c.stroke(leaves)
      c.fillStyle = color
      c.beginPath()
      c.ellipse(0, 0, 3.5, 9, 0, 0, Math.PI * 2)
      c.fill()
      c.restore()
    }
    const yScale = aspect * 2
    const rows = Math.max(5, Math.round(1024 / (aspect * band * 0.94)))
    for (let i = 0; i < rows; i++) {
      const y = ((i + 0.4) * h) / rows
      sprig(left + band * 0.5, y, band / 115, h / rows / 100, '#ebebeb')
      c.fillStyle = '#d4d4d4'
      for (const x of [0.125, 0.87])
        for (let j = 0; j < 6; j++) {
          c.beginPath()
          c.ellipse(
            left + band * x,
            ((i + j / 6) * h) / rows,
            band * 0.015,
            band * 0.015 * yScale,
            0,
            0,
            Math.PI * 2,
          )
          c.fill()
        }
    }
    const columns = aspect > 0.55 ? 9 : 5
    const repeat = Math.round(columns / aspect / 1.55)
    for (let i = 0; i < repeat; i++)
      for (let j = 0; j < columns; j++) {
        const u = (j + 0.4 + 0.5 * (i % 2)) / columns
        if (u > 0.97) continue
        const size = 4.6 / columns
        sprig(u * left, ((i + 0.43) * h) / repeat, size, size * yScale, '#282828')
      }
    return tile
  }
  function makeCloth() {
    const gl = curtain.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      depth: true,
    })
    if (!gl) return null
    const program = gl.createProgram()
    function compile(type, source) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(shader))
      gl.attachShader(program, shader)
      gl.deleteShader(shader)
    }
    compile(
      gl.VERTEX_SHADER,
      `
 precision highp float;
 attribute vec2 uv;
 uniform float side,phase,aspect,pleats;
 varying vec2 tex;
 varying vec3 normal;
 varying float ridge;
 float ease(float x){return smoothstep(0.,1.,x);}
 // Pull starts at the rings. The lower edge lags and swings past the pull.
 vec3 fabric(vec2 q){
   float u=q.x,v=q.y;
   float t=phase+.009*side;
   float travel=ease((t-.085-.159*v-.055*v*v)/.69);
   float lift=sin(travel*3.141593);
   float wave=sin(8.7*v-14.*t+side*.48);
   float bow=lift*(.105*sin(3.14159*v)+.038*v*wave);
   float gap=1.21*travel+bow;
   float squeeze=1.-.56*travel-.095*lift*(1.-v);
   float bustle=sin(t*10.-v*5.+side)*lift;
   float offset=.017*sin(v*5.+t*3.+side)*v+.028*bustle*v;
   float x=1.004-gap-(1.-u)*(squeeze+.014)+offset*sin(3.14159*u);
   float folds=6.2831853*pleats;
   float a=folds*(u+.018*sin(8.*u+2.*v+side)+.013*sin(13.*u-3.*v+t*2.)+
     .012*v*sin(v*3.8+u*10.+t*4.+side)+.023*lift*sin(8.*u+9.*t-6.*v));
   float z=(sin(a)+.17*sin(2.*a+.7)+.15*sin(a*.52+v*2.9))*(.142+.045*travel)/pleats;
   z+=.033*v*sin(7.*u+side+4.*t)*lift;
   float y=v+lift*(.018*v*sin(6.*u-7.*t+side)-.054*u*v*v)+.009*v*wave*lift;
   return vec3(x,y,z);
 }
 void main(){
   vec3 p=fabric(uv);
   vec3 dx=fabric(uv+vec2(.0007,0.))-p;
   vec3 dy=fabric(uv+vec2(0.,.0007))-p;
   dx.y/=aspect;dy.y/=aspect;
   normal=normalize(cross(dx,dy));
   ridge=p.z*pleats;
   tex=uv;
   gl_Position=vec4(side*(1.-p.x),1.-2.*p.y,-p.z,1.);
 }`,
    )
    compile(
      gl.FRAGMENT_SHADER,
      `
 precision highp float;
 uniform sampler2D thread;
 uniform float side,phase;
 varying vec2 tex;
 varying vec3 normal;
 varying float ridge;
 void main(){
   vec3 n=normalize(normal);
   vec3 key=normalize(vec3(.67*side,-.36,.64));
   float dotKey=max(0.,dot(n,key));
   float pile=pow(max(0.,1.-abs(n.z)),1.3);
   float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
   float wash=1.-.36*pow(abs(tex.y-.39)*1.58,2.)-.19*(1.-tex.x);
   float fold=smoothstep(-.22,.18,ridge);
   float light=(.23+.47*dotKey+.52*fold+.24*pile)*wash;
   float edge=smoothstep(.975,1.,tex.x);
   vec3 silk=mix(vec3(.135,.009,.032),vec3(.536,.062,.123),clamp(light-.11,0.,1.));
   silk+=vec3(.122,.078,.045)*pow(dotKey,7.)*(.22+.78*fold);
   silk*=.54+.55*fold+.18*dotKey;
   silk*=1.-.32*edge;
   float threadValue=texture2D(thread,tex).r;
   vec3 gold=mix(vec3(.52,.29,.085),vec3(1.,.87,.55),clamp(.2+.45*dotKey+.4*fold+.13*grain,0.,1.));
   gold*=.77+.24*wash+.08*sin(170.*tex.y+side);
   vec3 cloth=mix(silk,gold,threadValue*(threadValue<.22?.62:1.));
   gl_FragColor=vec4(cloth+grain*.037,1.);
 }`,
    )
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
    gl.useProgram(program)
    const loc = (name) => gl.getUniformLocation(program, name)
    const side = loc('side'),
      phase = loc('phase')
    const cols = 160,
      rows = 56,
      verts = [],
      triangles = []
    for (let y = 0; y <= rows; y++)
      for (let x = 0; x <= cols; x++) {
        verts.push(x / cols, (y / rows) * 1.12 - 0.012)
        if (y < rows && x < cols) {
          const i = y * (cols + 1) + x
          triangles.push(i, i + 1, i + cols + 1, i + cols + 1, i + 1, i + cols + 2)
        }
      }
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW)
    const uv = gl.getAttribLocation(program, 'uv')
    gl.enableVertexAttribArray(uv)
    gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0)
    const indices = gl.createBuffer()
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(triangles), gl.STATIC_DRAW)
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.enable(gl.DEPTH_TEST)
    let width, height
    return {
      draw(p) {
        if (gl.isContextLost()) return finishCurtain()
        if (width !== innerWidth || height !== innerHeight) {
          width = innerWidth
          height = innerHeight
          const ratio = Math.min(devicePixelRatio || 1, 2, 1750 / Math.max(width, height))
          curtain.width = Math.ceil(width * ratio)
          curtain.height = Math.ceil(height * ratio)
          gl.viewport(0, 0, curtain.width, curtain.height)
          const aspect = width / (2 * height)
          gl.uniform1f(loc('aspect'), aspect)
          gl.uniform1f(loc('pleats'), Math.min(8, Math.max(3.3, width / 192)))
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, wovenBorder(aspect))
          gl.generateMipmap(gl.TEXTURE_2D)
        }
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
        gl.uniform1f(phase, p)
        for (const s of [-1, 1]) {
          gl.uniform1f(side, s)
          gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_SHORT, 0)
        }
      },
      release() {
        gl.deleteTexture(texture)
        gl.deleteBuffer(indices)
        gl.deleteBuffer(buffer)
        gl.deleteProgram(program)
      },
    }
  }
  function finishCurtain() {
    if (curtainDone) return
    curtainDone = true
    clearTimeout(curtainGuard)
    cancelAnimationFrame(curtainFrame)
    cloth?.release()
    cloth = null
    curtain.hidden = true
    curtain.width = curtain.height = 1
    $('#silkFallback').hidden = true
    opener.inert = false
    cover.classList.remove('behind-silk')
  }
  function startCurtain() {
    if (reduced.matches || finished) return finishCurtain()

    opener.inert = true
    cover.classList.add('behind-silk')
    curtainGuard = setTimeout(finishCurtain, 4300)
    try {
      cloth = makeCloth()
    } catch {
      cloth = null
    }
    const layer = cloth ? curtain : $('#silkFallback')
    layer.hidden = false
    let last = performance.now(),
      p = 0,
      boost = 1,
      grab = null
    const draw = () => {
      if (cloth) cloth.draw(p)
      else {
        const distance = smooth((p - 0.08) / 0.86) * 102
        layer.firstElementChild.style.transform = 'translateX(-' + distance + '%)'
        layer.lastElementChild.style.transform = 'translateX(' + distance + '%)'
      }
    }
    function frame(now) {
      if (finished || curtainDone) return
      if (!grab) p += (Math.min(80, now - last) * boost) / 2750
      last = now
      if (p >= 1) return finishCurtain()
      if (p > 0.57 && !grab) {
        opener.inert = false
        layer.style.pointerEvents = 'none'
      }
      try {
        draw()
      } catch {
        return finishCurtain()
      }
      if (!curtainDone) curtainFrame = requestAnimationFrame(frame)
    }
    layer.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return
      layer.setPointerCapture(e.pointerId)
      grab = { x: e.clientX, initial: p }
    }
    layer.onpointermove = (e) => {
      if (!grab || !e.isPrimary) return
      p = Math.max(
        grab.initial,
        Math.min(0.99, grab.initial + (Math.abs(e.clientX - grab.x) / innerWidth) * 1.5),
      )
    }
    layer.onlostpointercapture = () => {
      if (grab && p - grab.initial < 0.018) boost = 2.4
      grab = null
    }
    draw()
    curtainFrame = requestAnimationFrame(frame)
  }
  function dissolve() {
    if (finished) return
    cover.classList.add('dissolve')
    main.inert = true
    main.hidden = false
    main.classList.add('enhanced', 'from-envelope')
    window.dispatchEvent(new Event('resize'))
    scrollTo(0, 0)
    const fade = cover.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 570,
      easing: 'ease-in-out',
      fill: 'forwards',
    })
    motion.push(fade)
    fade.onfinish = enter
  }

  function unseal() {
    if (opening || finished) return
    if (!curtainDone && opener.inert) return
    const letter = $('#letter')
    if (reduced.matches || !letter.animate || letter.classList.contains('missing')) return enter()
    opening = true
    guard = setTimeout(enter, 4100)
    if (!curtainDone) deferred = setTimeout(finishCurtain, 900)
    try {
      const box = letter.getBoundingClientRect(),
        h = box.height
      const center = innerHeight / 2 - box.top - h / 2
      const rest = center + 0.42 * h
      const ease = 'cubic-bezier(.32,0,.22,1)'
      const place = (y, scale = 1) => 'translateY(' + y + 'px) scale(' + scale + ')'
      const play = (el, frames, duration, delay = 0, easing = ease) => {
        const a = el.animate(frames, { duration, delay, easing, fill: 'both' })
        motion.push(a)
        return a
      }
      const move = (el, frames, duration, delay = 0) =>
        play(
          el,
          frames.map(([offset, transform, easing = ease]) => ({ offset, transform, easing })),
          duration,
          delay,
          'linear',
        )
      const hover = getComputedStyle(letter).transform
      cover.classList.add('opening')
      opener.setAttribute('aria-disabled', 'true')
      if (hover !== 'none') play(letter, [{ transform: hover }, { transform: 'none' }], 380)
      all('#cover>.fleur,#cover>.label,#cover>.names,#cover>.date,#open>.label').forEach(
        (el, i) => {
          play(
            el,
            [
              { opacity: 1, transform: 'none' },
              { opacity: 0, transform: 'translateY(-16px)' },
            ],
            380,
            i * 32,
          )
        },
      )
      // Light catches the wax seal before the flap tilts toward the viewer.
      play(
        $('.glint'),
        [
          { opacity: 0, transform: 'translateX(-18%)' },
          { opacity: 0.93, offset: 0.46 },
          { opacity: 0, transform: 'translateX(18%)' },
        ],
        510,
        0,
        'ease-in-out',
      )
      move(
        $('.wax'),
        [
          [0, 'scale(1)'],
          [0.55, 'scale(1.075)'],
          [1, 'scale(1)'],
        ],
        510,
      )
      const turn = 'cubic-bezier(.43,.03,.22,1)'
      for (const side of ['.face', '.liner']) {
        const front = side === '.face'
        play(
          $(side),
          [0, 0.4999, 0.5, 1].map((offset) => ({
            offset,
            transform: 'rotateX(' + offset * 180 + 'deg)',
            opacity: Number(front === offset < 0.5),
          })),
          1030,
          260,
          turn,
        )
      }
      play(
        $('.shade'),
        [
          { transform: 'scaleY(1)', opacity: 0.85 },
          { transform: 'scaleY(.03)', opacity: 0 },
        ],
        510,
        260,
      )
      // Keep the back, hinge and front panel together as they slip downward.
      const drift = 'cubic-bezier(.45,0,.58,1)'
      all('#letter>.shell,#letter>.hinge,#letter>.throat,#letter>.pocket,#letter>.shade').forEach(
        (el) => {
          move(
            el,
            [
              [0, 'none'],
              [0.34, place(rest)],
              [0.46, place(rest), drift],
              [0.76, place(center + 1.18 * h), 'cubic-bezier(.38,0,.76,.4)'],
              [1, place(center + innerHeight * 0.6 + 1.25 * h)],
            ],
            2650,
          )
          play(el, [{ opacity: 1 }, { opacity: 0 }], 510, 2100)
        },
      )
      const paper = $('.paper')
      move(
        paper,
        [
          [0, 'none'],
          [0.34, place(rest)],
          [0.43, place(rest), 'cubic-bezier(.3,0,.28,1)'],
          [0.74, place(center - 0.065 * h), ease],
          [1, place(center - 0.02 * h)],
        ],
        2650,
      )
      // Scale independently once the lower edge is clear of the pocket.
      play(
        paper,
        [{ scale: '1' }, { scale: '1.23', offset: 0.75 }, { scale: '1.27' }],
        930,
        1920,
      ).onfinish = dissolve
    } catch {
      enter()
    }
  }
  opener.onclick = unseal
  $('#skip').onclick = enter

  const escape = (e) => {
    if (e.key === 'Escape') enter()
  }
  const reduce = () => {
    if (reduced.matches) {
      finishCurtain()
      if (opening) enter()
    }
  }
  const base = $('#base')
  const missing = () => $('#letter').classList.add('missing')
  base.addEventListener('error', missing)
  if (base.complete && !base.naturalWidth) missing()
  document.addEventListener('keydown', escape)
  reduced.addEventListener('change', reduce)
  main.hidden = true
  cover.hidden = skipButton.hidden = false
  try {
    startCurtain()
  } catch {
    finishCurtain()
  }
  return () => {
    finished = true
    clearTimeout(guard)
    clearTimeout(deferred)
    finishCurtain()
    motion.forEach((a) => a.cancel())
    document.removeEventListener('keydown', escape)
    reduced.removeEventListener('change', reduce)
    base.removeEventListener('error', missing)
    skipButton.onclick = opener.onclick = null
    for (const layer of [curtain, $('#silkFallback')]) {
      layer.onpointerdown = layer.onpointermove = layer.onlostpointercapture = null
      layer.style.pointerEvents = ''
    }
    cover.hidden = skipButton.hidden = true
    main.hidden = false
    main.inert = false
    cover.classList.remove('opening', 'dissolve')
    opener.removeAttribute('aria-disabled')
  }
}
