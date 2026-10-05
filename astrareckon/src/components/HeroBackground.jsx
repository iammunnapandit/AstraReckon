import { useEffect, useRef } from 'react'
import { landDots, toSphere } from '../data/globeLand'

// Code-drawn hero globe (canvas) over brand-tinted glows (CSS in .hero-bg): a sunlit Earth drawn
// as a dot-matrix map that turns slowly, gold data pulses flying between business hubs, and a
// satellite on a tilted orbit. It is centred on the hero's visual box (the `visualRef` element:
// beside the copy on wide screens, under it on smaller ones), where a mouse can drag it to spin.
// If that box is hidden it falls back to a faded backdrop in the bottom corner.
// Reduced-motion visitors get one still frame.

const TAU = Math.PI * 2
const DEG = Math.PI / 180

// "r, g, b" — the logo's gold, its mark blue, and a sky blue for light on the planet
const GOLD = '220, 159, 44'
const GOLD_LIGHT = '240, 193, 90'
const BLUE = '13, 95, 168'
const SKY = '150, 205, 255'

const TURN_SECONDS = 90 // one full turn of the globe
const START_LON = 50 // longitude facing the viewer on load: Europe, Africa, the Middle East, India
const TILT = 0.36 // radians the north pole leans towards the viewer
const ROLL = -0.2 // radians the axis leans sideways, like Earth's
const LIGHT = normalize([-0.55, 0.55, 0.63]) // sun direction in view space: upper left, in front

const ARC_COUNT = 6 // data arcs alive at once
const ARC_HOLD = 1.2 // seconds an arc stays after its pulse lands
const ARC_FADE = 0.9
const ORBIT_SECONDS = 16 // one lap of the satellite
const ORBIT_RADIUS = 1.3 // in globe radii
const ORBIT_TILT = 0.26 // radians: ring seen almost edge-on
const ORBIT_ROLL = -0.42 // radians: ring runs diagonally
const GRID_STEPS = 72 // segments per latitude / longitude line

// Land dots are bucketed by how brightly they're lit, so each bucket is a single fill
const BUCKETS = 7
const BUCKET_FILL = Array.from({ length: BUCKETS }, (_, k) => {
  const t = k / (BUCKETS - 1)
  const mix = (a, b) => Math.round(a + (b - a) * t)
  return `rgba(${mix(120, 246)}, ${mix(178, 251)}, ${mix(238, 255)}, ${(0.22 + 0.74 * t).toFixed(2)})`
})

// Latitude / longitude lines as parametric circles on the unit sphere
const MERIDIANS = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI) // 6 great circles = 12 meridians
const PARALLELS = [-60, -30, 0, 30, 60].map((d) => d * DEG)

// Business hubs the data arcs fly between
const HUBS = [
  [28.61, 77.21], // New Delhi
  [19.08, 72.88], // Mumbai
  [12.97, 77.59], // Bengaluru
  [25.2, 55.27], // Dubai
  [24.71, 46.68], // Riyadh
  [51.51, -0.13], // London
  [50.11, 8.68], // Frankfurt
  [40.71, -74.01], // New York
  [43.65, -79.38], // Toronto
  [37.77, -122.42], // San Francisco
  [1.35, 103.82], // Singapore
  [35.68, 139.69], // Tokyo
  [-33.87, 151.21], // Sydney
  [-26.2, 28.05], // Johannesburg
  [-1.29, 36.82], // Nairobi
  [-23.55, -46.63], // São Paulo
].map(([lat, lon]) => toSphere(lat, lon))

const LAND = landDots()

function normalize(v) {
  const l = Math.hypot(v[0], v[1], v[2])
  return [v[0] / l, v[1] / l, v[2] / l]
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const pick = (list) => list[Math.floor(Math.random() * list.length)]

// A pulse between two hubs; `depthOf` gives a point's current depth (> 0 faces the viewer)
// so new arcs start on the visible side.
function makeArc(now, depthOf) {
  let a
  let b
  let omega
  for (let tries = 0; ; tries++) {
    a = pick(HUBS)
    b = pick(HUBS)
    omega = Math.acos(clamp(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1))
    if (omega < 0.3 || omega > 1.9) continue
    if (tries > 40 || (depthOf(a) > 0.2 && depthOf(b) > -0.1)) break
  }
  return {
    a,
    b,
    omega,
    lift: 0.06 + omega * 0.16, // longer arcs fly higher
    born: now + Math.random() * 1.2,
    travel: 1.5 + omega * 1.1, // seconds for the pulse to cross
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

export default function HeroBackground({ visualRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const host = canvas.closest('section') ?? canvas.parentElement // pointer parallax over the whole hero
    const visual = visualRef?.current // drag target on wide screens
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0
    let h = 0
    let cx = 0
    let cy = 0
    let R = 0
    let alpha = 1
    let dotR = 1
    let wide = false
    let arcs = []
    let spin = -START_LON * DEG // rotation about the polar axis; longitude -spin faces the viewer
    let vel = TAU / TURN_SECONDS // radians per second; dragging overrides it, then it eases back
    let dragTilt = 0
    let drag = null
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
    const cr = Math.cos(ROLL)
    const sr = Math.sin(ROLL)
    const setRotation = () => {
      cs = Math.cos(spin + view.yaw)
      sn = Math.sin(spin + view.yaw)
      cp = Math.cos(TILT + view.tilt + dragTilt)
      sp = Math.sin(TILT + view.tilt + dragTilt)
    }

    // Globe model space → view space (in globe radii), z pointing at the viewer
    const toView = (x, y, z, out) => {
      const x1 = x * cs + z * sn
      const z1 = -x * sn + z * cs
      const y2 = y * cp - z1 * sp
      out[0] = x1 * cr - y2 * sr
      out[1] = x1 * sr + y2 * cr
      out[2] = y * sp + z1 * cp
      return out
    }
    const depthOf = (p) => toView(p[0], p[1], p[2], m)[2]

    const arcView = (arc, t, out) => {
      arcPoint(arc, t, m)
      return toView(m[0], m[1], m[2], out)
    }

    // The orbit ring doesn't turn with the globe; it only follows the pointer parallax
    const oRollC = Math.cos(ORBIT_ROLL)
    const oRollS = Math.sin(ORBIT_ROLL)
    const oTiltC = Math.cos(ORBIT_TILT)
    const oTiltS = Math.sin(ORBIT_TILT)
    const orbitView = (s, out) => {
      const x0 = Math.cos(s) * ORBIT_RADIUS
      const z0 = Math.sin(s) * ORBIT_RADIUS
      const y1 = -z0 * oTiltS
      const z1 = z0 * oTiltC
      const x2 = x0 * oRollC - y1 * oRollS
      const y2 = x0 * oRollS + y1 * oRollC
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
    // in front of the planet's disc (drawn light there, blue against the page)
    const overDisc = (v) => v[2] >= 0 && v[0] * v[0] + v[1] * v[1] < 1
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

    const disc = (r = R) => {
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, TAU)
    }

    const glowDot = (x, y, a, size = 1) => {
      const r = 12 * size
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, `rgba(${GOLD_LIGHT}, ${0.7 * a})`)
      g.addColorStop(1, `rgba(${GOLD_LIGHT}, 0)`)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(x, y, r, 0, TAU)
      ctx.fill()
      ctx.fillStyle = `rgba(255, 246, 222, ${a})`
      ctx.beginPath()
      ctx.arc(x, y, 2.2 * size, 0, TAU)
      ctx.fill()
    }

    // Faint latitude / longitude lines across the oceans, near side only
    const traceCircle = (point, path) => {
      point(0, m)
      toView(m[0], m[1], m[2], prev)
      for (let k = 1; k <= GRID_STEPS; k++) {
        point(k / GRID_STEPS, m)
        toView(m[0], m[1], m[2], cur)
        if (prev[2] > 0 && cur[2] > 0) {
          path.moveTo(px(prev), py(prev))
          path.lineTo(px(cur), py(cur))
        }
        prev[0] = cur[0]
        prev[1] = cur[1]
        prev[2] = cur[2]
      }
    }

    const drawGraticule = () => {
      const path = new Path2D()
      for (const lon of MERIDIANS) {
        const c = Math.cos(lon)
        const s = Math.sin(lon)
        traceCircle((u, out) => {
          const a = u * TAU
          out[0] = Math.cos(a) * c
          out[1] = Math.sin(a)
          out[2] = Math.cos(a) * s
        }, path)
      }
      for (const lat of PARALLELS) {
        const r = Math.cos(lat)
        const y = Math.sin(lat)
        traceCircle((u, out) => {
          const a = u * TAU
          out[0] = Math.cos(a) * r
          out[1] = y
          out[2] = Math.sin(a) * r
        }, path)
      }
      ctx.lineWidth = 1
      ctx.strokeStyle = `rgba(${SKY}, 0.09)`
      ctx.stroke(path)
    }

    // Continents as a dot matrix, lit by the sun and fading into the limb
    const drawLand = () => {
      const paths = Array.from({ length: BUCKETS }, () => new Path2D())
      for (let i = 0; i < LAND.length; i += 3) {
        toView(LAND[i], LAND[i + 1], LAND[i + 2], cur)
        const z = cur[2]
        if (z <= 0.02) continue
        const lit = Math.max(0, cur[0] * LIGHT[0] + cur[1] * LIGHT[1] + z * LIGHT[2])
        const b = (0.16 + 0.84 * lit) * Math.min(1, z * 3.2)
        const k = Math.min(BUCKETS - 1, Math.floor(b * BUCKETS))
        const r = dotR * (0.6 + 0.4 * z)
        const x = px(cur)
        const y = py(cur)
        paths[k].moveTo(x + r, y)
        paths[k].arc(x, y, r, 0, TAU)
      }
      paths.forEach((path, k) => {
        ctx.fillStyle = BUCKET_FILL[k]
        ctx.fill(path)
      })
    }

    const drawGlobe = () => {
      // atmosphere: a soft blue halo on the page around the planet
      let g = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.5)
      g.addColorStop(0, 'rgba(48, 136, 228, 0.36)')
      g.addColorStop(0.25, 'rgba(48, 136, 228, 0.14)')
      g.addColorStop(1, 'rgba(48, 136, 228, 0)')
      ctx.fillStyle = g
      disc(R * 1.5)
      ctx.fill()

      // the planet, lit from the upper left
      const lx = cx + LIGHT[0] * R * 0.62
      const ly = cy - LIGHT[1] * R * 0.62
      g = ctx.createRadialGradient(lx, ly, R * 0.04, cx, cy, R)
      g.addColorStop(0, '#5aa6ec')
      g.addColorStop(0.38, '#2370c4')
      g.addColorStop(0.78, '#11458f')
      g.addColorStop(1, '#0a2b60')
      ctx.fillStyle = g
      disc()
      ctx.fill()

      drawGraticule()
      drawLand()

      // atmosphere seen through the edge of the disc
      g = ctx.createRadialGradient(cx, cy, R * 0.74, cx, cy, R)
      g.addColorStop(0, `rgba(${SKY}, 0)`)
      g.addColorStop(0.75, `rgba(${SKY}, 0.12)`)
      g.addColorStop(1, `rgba(${SKY}, 0.5)`)
      ctx.fillStyle = g
      disc()
      ctx.fill()

      // night side
      g = ctx.createLinearGradient(lx, ly, cx + (cx - lx) * 1.7, cy + (cy - ly) * 1.7)
      g.addColorStop(0, 'rgba(4, 16, 42, 0)')
      g.addColorStop(0.5, 'rgba(4, 16, 42, 0.06)')
      g.addColorStop(1, 'rgba(4, 16, 42, 0.58)')
      ctx.fillStyle = g
      disc()
      ctx.fill()

      // sun glint
      g = ctx.createRadialGradient(lx, ly, 0, lx, ly, R * 0.7)
      g.addColorStop(0, 'rgba(255, 255, 255, 0.24)')
      g.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.fillStyle = g
      disc()
      ctx.fill()

      // crisp rim, brightest where the light hits
      g = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R)
      g.addColorStop(0, 'rgba(255, 255, 255, 0.75)')
      g.addColorStop(0.55, 'rgba(255, 255, 255, 0.12)')
      g.addColorStop(1, 'rgba(255, 255, 255, 0)')
      ctx.strokeStyle = g
      ctx.lineWidth = 1.5
      disc(R - 0.5)
      ctx.stroke()
    }

    // Hubs facing the viewer: a small light with a gold ring, twinkling gently
    const drawHubs = (now) => {
      for (let i = 0; i < HUBS.length; i++) {
        const p = HUBS[i]
        toView(p[0], p[1], p[2], cur)
        if (cur[2] <= 0.05) continue
        const a = Math.min(1, cur[2] * 2.5) * (0.75 + 0.25 * Math.sin(now * 1.6 + i * 1.7))
        const x = px(cur)
        const y = py(cur)
        ctx.fillStyle = `rgba(255, 248, 230, ${0.95 * a})`
        ctx.beginPath()
        ctx.arc(x, y, 1.9, 0, TAU)
        ctx.fill()
        ctx.strokeStyle = `rgba(${GOLD_LIGHT}, ${0.75 * a})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(x, y, 4.2, 0, TAU)
        ctx.stroke()
      }
    }

    const drawArcs = (now, still) => {
      for (let i = 0; i < arcs.length; i++) {
        const arc = arcs[i]
        const age = still ? arc.travel * 0.7 : now - arc.born
        if (age < 0) continue
        if (age > arc.travel + ARC_HOLD + ARC_FADE) {
          arcs[i] = makeArc(now, depthOf)
          continue
        }
        const head = Math.min(1, age / arc.travel)
        const fade = age > arc.travel + ARC_HOLD ? 1 - (age - arc.travel - ARC_HOLD) / ARC_FADE : 1

        // trace from the origin to the pulse: a faint gold path with a bright comet tail
        const steps = Math.max(2, Math.ceil(40 * head))
        arcView(arc, 0, prev)
        for (let k = 1; k <= steps; k++) {
          const t = (k / steps) * head
          arcView(arc, t, cur)
          if (!hidden(prev) && !hidden(cur)) {
            const depth = clamp(0.45 + (prev[2] + cur[2]) * 0.35, 0.2, 1)
            const tail = head < 1 ? Math.max(0, 1 - (head - t) / 0.22) : 0
            const a = fade * depth * (0.32 + 0.68 * tail)
            segment(prev, cur, `rgba(${tail > 0 ? GOLD_LIGHT : GOLD}, ${a})`, 1.1 + tail * 0.9)
          }
          prev[0] = cur[0]
          prev[1] = cur[1]
          prev[2] = cur[2]
        }

        if (head < 1) {
          arcView(arc, head, cur)
          if (!hidden(cur)) glowDot(px(cur), py(cur), clamp(0.5 + cur[2] * 0.5, 0.35, 1) * fade)
        } else if (!still) {
          // landing ripple
          toView(arc.b[0], arc.b[1], arc.b[2], cur)
          if (cur[2] > 0) {
            const r = Math.min(1, (age - arc.travel) / 1.2)
            ctx.strokeStyle = `rgba(${GOLD_LIGHT}, ${(1 - r) * 0.85 * fade * clamp(cur[2] * 2, 0, 1)})`
            ctx.lineWidth = 1.4
            ctx.beginPath()
            ctx.arc(px(cur), py(cur), 4 + r * 16, 0, TAU)
            ctx.stroke()
          }
        }
      }
    }

    const drawOrbit = (now, still) => {
      const sat = still ? 2.4 : ((now / ORBIT_SECONDS) * TAU) % TAU
      const steps = 140
      orbitView(0, prev)
      for (let k = 1; k <= steps; k++) {
        const s = (k / steps) * TAU
        orbitView(s, cur)
        if (!hidden(prev) && !hidden(cur)) {
          let behind = (sat - s) % TAU
          if (behind < 0) behind += TAU
          const trail = Math.max(0, 1 - behind / 1.5) // gold trail behind the satellite
          const depth = clamp(0.45 + (prev[2] + cur[2]) * 0.3, 0.25, 1)
          if (trail > 0) segment(prev, cur, `rgba(${GOLD_LIGHT}, ${depth * (0.15 + 0.75 * trail)})`, 1.5)
          else if (overDisc(cur)) segment(prev, cur, `rgba(${SKY}, ${depth * 0.32})`, 1)
          else segment(prev, cur, `rgba(${BLUE}, ${depth * 0.26})`, 1)
        }
        prev[0] = cur[0]
        prev[1] = cur[1]
        prev[2] = cur[2]
      }
      orbitView(sat, cur)
      if (!hidden(cur)) glowDot(px(cur), py(cur), clamp(0.6 + cur[2] * 0.4, 0.4, 1), 1.15)
    }

    const draw = (now, still) => {
      ctx.clearRect(0, 0, w, h)
      ctx.globalAlpha = alpha
      ctx.lineCap = 'round'
      setRotation()
      drawGlobe()
      drawHubs(now)
      drawArcs(now, still)
      drawOrbit(now, still)
      ctx.globalAlpha = 1
    }

    // Centred on the visual box; without one, a faded backdrop rising from the bottom corner
    const layout = () => {
      const c = canvas.getBoundingClientRect()
      const v = visual?.getBoundingClientRect()
      wide = !!v && v.width > 0
      if (wide) {
        cx = v.left - c.left + v.width / 2
        cy = v.top - c.top + v.height / 2
        R = Math.min(v.width, v.height) * 0.44
        alpha = 1
      } else {
        R = Math.min(w * 0.6, 380)
        cx = w * 0.86
        cy = h - R * 0.18
        alpha = w < 640 ? 0.16 : 0.22
      }
      dotR = clamp(R * 0.0062, 0.75, 2)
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
        setRotation()
        arcs = Array.from({ length: ARC_COUNT }, (_, i) => {
          const arc = makeArc(now, depthOf)
          arc.born = now + i * 0.6 // stagger so pulses don't fire together
          return arc
        })
      }
      draw(performance.now() / 1000, reduce)
    }

    const step = (ms) => {
      const dt = Math.min((ms - last) / 1000, 0.05) // seconds, capped after tab switches
      last = ms
      if (!drag) {
        vel += (TAU / TURN_SECONDS - vel) * (1 - Math.exp(-dt * 1.4)) // a flung globe eases back to its pace
        spin += vel * dt
        dragTilt *= Math.exp(-dt * 2.5)
      }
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
      if (drag) return
      const r = host.getBoundingClientRect()
      aim.yaw = ((e.clientX - r.left) / r.width - 0.5) * 0.24
      aim.tilt = ((e.clientY - r.top) / r.height - 0.5) * 0.12
    }
    const onLeave = () => {
      aim.yaw = 0
      aim.tilt = 0
    }

    // Drag to spin (mouse only: on touch screens a swipe here should scroll the page)
    const onDown = (e) => {
      if (!wide || e.pointerType !== 'mouse' || e.button !== 0) return
      e.preventDefault()
      drag = { x: e.clientX, y: e.clientY, t: performance.now() }
      vel = 0
      visual.setPointerCapture(e.pointerId)
      visual.classList.add('is-dragging')
    }
    const onDrag = (e) => {
      if (!drag) return
      const now = performance.now()
      const turn = (e.clientX - drag.x) / R
      spin += turn
      dragTilt = clamp(dragTilt + ((e.clientY - drag.y) / R) * 0.5, -0.45, 0.45)
      vel = clamp(turn / Math.max(0.008, (now - drag.t) / 1000), -5, 5)
      drag = { x: e.clientX, y: e.clientY, t: now }
      if (reduce) draw(now / 1000, true)
    }
    const onUp = () => {
      if (!drag) return
      if (performance.now() - drag.t > 90) vel = 0 // held still before letting go: no fling
      drag = null
      visual.classList.remove('is-dragging')
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    if (visual) {
      ro.observe(visual)
      ro.observe(visual.parentElement) // the visual moves when the copy beside it changes height
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)

    host.addEventListener('pointermove', onPointer)
    host.addEventListener('pointerleave', onLeave)
    visual?.addEventListener('pointerdown', onDown)
    visual?.addEventListener('pointermove', onDrag)
    visual?.addEventListener('pointerup', onUp)
    visual?.addEventListener('pointercancel', onUp)
    document.addEventListener('visibilitychange', onVisibility)

    resize()
    start()

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointermove', onPointer)
      host.removeEventListener('pointerleave', onLeave)
      visual?.removeEventListener('pointerdown', onDown)
      visual?.removeEventListener('pointermove', onDrag)
      visual?.removeEventListener('pointerup', onUp)
      visual?.removeEventListener('pointercancel', onUp)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [visualRef])

  return (
    <div className="hero-bg" aria-hidden="true">
      <canvas ref={canvasRef} className="hero-bg__globe" />
    </div>
  )
}
