import { useEffect, useRef } from 'react'

// Code-drawn hero backdrop (canvas) over brand-tinted glows (CSS in .hero-bg):
// a dotted globe turning slowly, gold data pulses travelling along arcs between points,
// and a satellite on a tilted orbit. It sits right of the copy on wide screens and rises,
// faded, from the bottom corner on smaller ones. Reduced-motion visitors get one still frame.

const BLUE = '13, 95, 168' // logo mark blue
const GOLD = '220, 159, 44' // "Reckon" gold
const GOLD_LIGHT = '240, 193, 90'
const TAU = Math.PI * 2

const TURN_SECONDS = 70 // one full turn of the globe
const TILT = 0.38 // radians the north pole leans towards the viewer
const ARC_COUNT = 7 // data arcs alive at once
const ARC_HOLD = 1.4 // seconds an arc stays after its pulse lands
const ARC_FADE = 0.9
const ORBIT_SECONDS = 18 // one lap of the satellite
const ORBIT_RADIUS = 1.24 // in globe radii
const ORBIT_TILT = 0.3 // radians: ring seen almost edge-on
const ORBIT_ROLL = -0.42 // radians: ring runs diagonally
const GRID_STEPS = 72 // segments per latitude / longitude line

// Dot size / opacity by depth bucket: 0 = far side, 1..5 = near side (5 faces the viewer)
const DOT_R = [0.6, 0.75, 0.9, 1.05, 1.25, 1.45]
const DOT_A = [0.07, 0.28, 0.42, 0.56, 0.72, 0.9]

// Latitude / longitude lines as parametric circles on the unit sphere, u in [0, 1]
const MERIDIANS = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI) // 6 great circles = 12 meridians
const PARALLELS = [-60, -30, 0, 30, 60].map((d) => (d * Math.PI) / 180)

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

// Evenly spaced points on a unit sphere (Fibonacci lattice)
function spherePoints(n) {
  const pts = new Float32Array(n * 3)
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * i + 1) / n
    const r = Math.sqrt(1 - y * y)
    pts[i * 3] = Math.cos(golden * i) * r
    pts[i * 3 + 1] = y
    pts[i * 3 + 2] = Math.sin(golden * i) * r
  }
  return pts
}

function randomOnSphere() {
  const y = -0.7 + Math.random() * 1.5 // keep arcs away from the poles
  const r = Math.sqrt(1 - y * y)
  const a = Math.random() * TAU
  return [Math.cos(a) * r, y, Math.sin(a) * r]
}

function makeArc(now) {
  let a
  let b
  let omega
  do {
    a = randomOnSphere()
    b = randomOnSphere()
    omega = Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1))
  } while (omega < 0.6 || omega > 2.2)
  return {
    a,
    b,
    omega,
    lift: 0.1 + omega * 0.1, // longer arcs fly higher
    born: now + Math.random() * 1.5,
    travel: 1.8 + omega * 1.1, // seconds for the pulse to cross
  }
}

// Point along the lifted great-circle arc (slerp between unit vectors), t in [0, 1]
function arcPoint(arc, t, out) {
  const { a, b, omega } = arc
  const s = Math.sin(omega)
  const k1 = Math.sin((1 - t) * omega) / s
  const k2 = Math.sin(t * omega) / s
  const h = 1 + arc.lift * Math.sin(Math.PI * t)
  out[0] = (a[0] * k1 + b[0] * k2) * h
  out[1] = (a[1] * k1 + b[1] * k2) * h
  out[2] = (a[2] * k1 + b[2] * k2) * h
  return out
}

export default function HeroBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const host = canvas.closest('section') ?? canvas.parentElement // pointer is tracked over the whole hero
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0
    let h = 0
    let cx = 0
    let cy = 0
    let R = 0
    let alpha = 1
    let dotScale = 1
    let pts = new Float32Array(0)
    let arcs = []
    let spin = -0.7 // rotation about the vertical axis
    let raf = 0
    let visible = true
    let last = performance.now()
    const view = { yaw: 0, tilt: 0 } // eased pointer parallax
    const aim = { yaw: 0, tilt: 0 }

    // scratch vectors, reused every frame
    const m = [0, 0, 0]
    const prev = [0, 0, 0]
    const cur = [0, 0, 0]

    // rotation terms, refreshed once per frame
    let cs = 1
    let sn = 0
    let cp = 1
    let sp = 0
    const setRotation = () => {
      cs = Math.cos(spin + view.yaw)
      sn = Math.sin(spin + view.yaw)
      cp = Math.cos(TILT + view.tilt)
      sp = Math.sin(TILT + view.tilt)
    }

    // Globe model space → view space (in globe radii), z pointing at the viewer
    const toView = (x, y, z, out) => {
      const x1 = x * cs + z * sn
      const z1 = -x * sn + z * cs
      out[0] = x1
      out[1] = y * cp - z1 * sp
      out[2] = y * sp + z1 * cp
      return out
    }

    const arcView = (arc, t, out) => {
      arcPoint(arc, t, m)
      return toView(m[0], m[1], m[2], out)
    }

    // The orbit ring doesn't turn with the globe; it only follows the pointer parallax
    const rollC = Math.cos(ORBIT_ROLL)
    const rollS = Math.sin(ORBIT_ROLL)
    const tiltC = Math.cos(ORBIT_TILT)
    const tiltS = Math.sin(ORBIT_TILT)
    const orbitView = (s, out) => {
      const x0 = Math.cos(s) * ORBIT_RADIUS
      const z0 = Math.sin(s) * ORBIT_RADIUS
      const y1 = -z0 * tiltS
      const z1 = z0 * tiltC
      const x2 = x0 * rollC - y1 * rollS
      const y2 = x0 * rollS + y1 * rollC
      const yc = Math.cos(view.yaw)
      const ys = Math.sin(view.yaw)
      const x3 = x2 * yc + z1 * ys
      const z3 = -x2 * ys + z1 * yc
      const tc = Math.cos(view.tilt)
      const ts = Math.sin(view.tilt)
      out[0] = x3
      out[1] = y2 * tc - z3 * ts
      out[2] = y2 * ts + z3 * tc
      return out
    }

    // behind the globe and inside its silhouette
    const hidden = (v) => v[2] < 0 && v[0] * v[0] + v[1] * v[1] < 1
    const px = (v) => cx + v[0] * R
    const py = (v) => cy - v[1] * R

    const segment = (a, b, style, width) => {
      ctx.strokeStyle = style
      ctx.lineWidth = width
      ctx.beginPath()
      ctx.moveTo(px(a), py(a))
      ctx.lineTo(px(b), py(b))
      ctx.stroke()
    }

    const glowDot = (x, y, a) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, 11)
      g.addColorStop(0, `rgba(${GOLD_LIGHT}, ${0.55 * a})`)
      g.addColorStop(1, `rgba(${GOLD_LIGHT}, 0)`)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(x, y, 11, 0, TAU)
      ctx.fill()
      ctx.fillStyle = `rgba(${GOLD}, ${a})`
      ctx.beginPath()
      ctx.arc(x, y, 2.4, 0, TAU)
      ctx.fill()
    }

    // Faint latitude / longitude lines on the near side, turning with the globe.
    // Segments go into two depth bands so the whole grid is just two strokes.
    const traceCircle = (point, near, far) => {
      point(0, m)
      toView(m[0], m[1], m[2], prev)
      for (let k = 1; k <= GRID_STEPS; k++) {
        point(k / GRID_STEPS, m)
        toView(m[0], m[1], m[2], cur)
        if (prev[2] > 0 && cur[2] > 0) {
          const path = prev[2] + cur[2] > 1 ? near : far
          path.moveTo(px(prev), py(prev))
          path.lineTo(px(cur), py(cur))
        }
        prev[0] = cur[0]
        prev[1] = cur[1]
        prev[2] = cur[2]
      }
    }

    const drawGraticule = () => {
      const near = new Path2D()
      const far = new Path2D()
      for (const lon of MERIDIANS) {
        const c = Math.cos(lon)
        const s = Math.sin(lon)
        traceCircle((u, out) => {
          const a = u * TAU
          out[0] = Math.cos(a) * c
          out[1] = Math.sin(a)
          out[2] = Math.cos(a) * s
        }, near, far)
      }
      for (const lat of PARALLELS) {
        const r = Math.cos(lat)
        const y = Math.sin(lat)
        traceCircle((u, out) => {
          const a = u * TAU
          out[0] = Math.cos(a) * r
          out[1] = y
          out[2] = Math.sin(a) * r
        }, near, far)
      }
      ctx.lineWidth = 1
      ctx.strokeStyle = `rgba(${BLUE}, 0.07)`
      ctx.stroke(far)
      ctx.strokeStyle = `rgba(${BLUE}, 0.13)`
      ctx.stroke(near)
    }

    const drawGlobe = () => {
      // atmosphere
      let g = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.5)
      g.addColorStop(0, `rgba(${BLUE}, 0.16)`)
      g.addColorStop(1, `rgba(${BLUE}, 0)`)
      ctx.fillStyle = g
      ctx.fillRect(cx - R * 1.5, cy - R * 1.5, R * 3, R * 3)

      // glassy body, lit from the top left
      g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.45, R * 0.05, cx, cy, R)
      g.addColorStop(0, 'rgba(255, 255, 255, 0.9)')
      g.addColorStop(0.6, 'rgba(234, 243, 253, 0.6)')
      g.addColorStop(1, 'rgba(196, 220, 246, 0.55)')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, TAU)
      ctx.fill()
      ctx.strokeStyle = `rgba(${BLUE}, 0.2)`
      ctx.lineWidth = 1
      ctx.stroke()

      drawGraticule()

      // dots, bucketed by depth so each bucket is a single fill
      const paths = DOT_R.map(() => new Path2D())
      for (let i = 0; i < pts.length; i += 3) {
        toView(pts[i], pts[i + 1], pts[i + 2], cur)
        const b = cur[2] < 0 ? 0 : 1 + Math.min(4, Math.floor(cur[2] * 5))
        const r = DOT_R[b] * dotScale
        const x = px(cur)
        const y = py(cur)
        paths[b].moveTo(x + r, y)
        paths[b].arc(x, y, r, 0, TAU)
      }
      paths.forEach((path, b) => {
        ctx.fillStyle = `rgba(${BLUE}, ${DOT_A[b]})`
        ctx.fill(path)
      })
    }

    const drawArcs = (now, still) => {
      for (let i = 0; i < arcs.length; i++) {
        const arc = arcs[i]
        const age = still ? arc.travel + 0.5 : now - arc.born
        if (age < 0) continue
        if (age > arc.travel + ARC_HOLD + ARC_FADE) {
          arcs[i] = makeArc(now)
          continue
        }
        const head = Math.min(1, age / arc.travel)
        const fade = age > arc.travel + ARC_HOLD ? 1 - (age - arc.travel - ARC_HOLD) / ARC_FADE : 1
        const moving = !still && head < 1

        // trace from the origin to the pulse; the last stretch glows gold
        const steps = Math.max(2, Math.ceil(36 * head))
        arcView(arc, 0, prev)
        for (let k = 1; k <= steps; k++) {
          const t = (k / steps) * head
          arcView(arc, t, cur)
          if (!hidden(prev) && !hidden(cur)) {
            const depth = clamp(0.35 + (prev[2] + cur[2]) * 0.4, 0.15, 1)
            const tail = moving ? Math.max(0, 1 - (head - t) / 0.18) : 0
            if (tail > 0) segment(prev, cur, `rgba(${GOLD}, ${fade * depth * (0.25 + 0.75 * tail)})`, 1.6)
            else segment(prev, cur, `rgba(${BLUE}, ${fade * depth * 0.5})`, 1.1)
          }
          prev[0] = cur[0]
          prev[1] = cur[1]
          prev[2] = cur[2]
        }

        if (moving) {
          arcView(arc, head, cur)
          if (!hidden(cur)) glowDot(px(cur), py(cur), clamp(0.45 + cur[2] * 0.6, 0.3, 1) * fade)
        }

        // origin marker
        toView(arc.a[0], arc.a[1], arc.a[2], cur)
        if (cur[2] > 0) {
          ctx.strokeStyle = `rgba(${GOLD}, ${0.7 * fade * clamp(0.35 + cur[2], 0, 1)})`
          ctx.lineWidth = 1.2
          ctx.beginPath()
          ctx.arc(px(cur), py(cur), 2.6, 0, TAU)
          ctx.stroke()
        }

        // landing: marker plus a ripple
        if (head === 1) {
          toView(arc.b[0], arc.b[1], arc.b[2], cur)
          if (cur[2] > 0) {
            const a = fade * clamp(0.35 + cur[2], 0, 1)
            ctx.fillStyle = `rgba(${GOLD}, ${0.85 * a})`
            ctx.beginPath()
            ctx.arc(px(cur), py(cur), 2.2, 0, TAU)
            ctx.fill()
            if (!still) {
              const r = Math.min(1, (age - arc.travel) / 1.1)
              ctx.strokeStyle = `rgba(${GOLD}, ${(1 - r) * 0.7 * a})`
              ctx.lineWidth = 1.2
              ctx.beginPath()
              ctx.arc(px(cur), py(cur), 3 + r * 14, 0, TAU)
              ctx.stroke()
            }
          }
        }
      }
    }

    const drawOrbit = (now, still) => {
      const sat = still ? 2.2 : ((now / ORBIT_SECONDS) * TAU) % TAU
      const steps = 120
      orbitView(0, prev)
      for (let k = 1; k <= steps; k++) {
        const s = (k / steps) * TAU
        orbitView(s, cur)
        if (!hidden(prev) && !hidden(cur)) {
          let behind = (sat - s) % TAU
          if (behind < 0) behind += TAU
          const trail = Math.max(0, 1 - behind / 1.4) // gold trail behind the satellite
          const depth = clamp(0.4 + (prev[2] + cur[2]) * 0.3, 0.2, 1)
          if (trail > 0) segment(prev, cur, `rgba(${GOLD}, ${depth * (0.15 + 0.7 * trail)})`, 1.4)
          else segment(prev, cur, `rgba(${BLUE}, ${depth * 0.22})`, 1)
        }
        prev[0] = cur[0]
        prev[1] = cur[1]
        prev[2] = cur[2]
      }
      orbitView(sat, cur)
      if (!hidden(cur)) glowDot(px(cur), py(cur), clamp(0.55 + cur[2] * 0.4, 0.35, 1))
    }

    const draw = (now, still) => {
      ctx.clearRect(0, 0, w, h)
      ctx.globalAlpha = alpha
      ctx.lineCap = 'round'
      setRotation()
      drawGlobe()
      drawArcs(now, still)
      drawOrbit(now, still)
      ctx.globalAlpha = 1
    }

    // Wide screens: globe right of the copy. Narrow: faded, rising from the bottom corner.
    const layout = () => {
      if (w >= 1100) {
        R = Math.min(h * 0.37, w * 0.22)
        cx = w * 0.765
        cy = h * 0.5
        alpha = 1
      } else {
        R = Math.min(w * 0.6, 360)
        cx = w * 0.8
        cy = h - R * 0.3
        alpha = w < 640 ? 0.3 : 0.42
      }
      dotScale = clamp(R / 300, 0.8, 1.25)
      const n = Math.round(clamp(R * R * 0.017, 600, 2000))
      if (n * 3 !== pts.length) pts = spherePoints(n)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      layout()
      if (!arcs.length) {
        const now = performance.now() / 1000
        arcs = Array.from({ length: ARC_COUNT }, (_, i) => {
          const arc = makeArc(now)
          arc.born = now + i * 0.75 // stagger so pulses don't fire together
          return arc
        })
      }
      draw(performance.now() / 1000, reduce)
    }

    const step = (ms) => {
      const dt = Math.min((ms - last) / 1000, 0.05) // seconds, capped after tab switches
      last = ms
      spin += dt * (TAU / TURN_SECONDS)
      const k = 1 - Math.exp(-dt * 3)
      view.yaw += (aim.yaw - view.yaw) * k
      view.tilt += (aim.tilt - view.tilt) * k
      draw(ms / 1000, false)
      raf = requestAnimationFrame(step)
    }

    const start = () => {
      if (reduce || raf || !visible || document.hidden) return
      last = performance.now()
      raf = requestAnimationFrame(step)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const onPointer = (e) => {
      const r = host.getBoundingClientRect()
      aim.yaw = ((e.clientX - r.left) / r.width - 0.5) * 0.4
      aim.tilt = ((e.clientY - r.top) / r.height - 0.5) * 0.2
    }
    const onLeave = () => {
      aim.yaw = 0
      aim.tilt = 0
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)

    host.addEventListener('pointermove', onPointer)
    host.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)

    resize()
    start()

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointermove', onPointer)
      host.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="hero-bg" aria-hidden="true">
      <canvas ref={canvasRef} className="hero-bg__globe" />
    </div>
  )
}
