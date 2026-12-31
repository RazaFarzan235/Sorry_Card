import { useEffect, useRef } from 'react'

const COLORS = ['#ffd48a', '#ff8fa8', '#fff1e2', '#d79be0', '#ffab6b']
const ROCKET_MS = 900
const SHOW_MS = 24000
const between = (min, max) => min + Math.random() * (max - min)
const pick = (list) => list[Math.floor(Math.random() * list.length)]

/** Crackers behind the page. The first one bursts where the photo appears. */
export default function Fireworks({ targetRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width
    let height
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      ctx.lineCap = 'round'
    }
    resize()
    window.addEventListener('resize', resize)

    const rockets = []
    let sparks = []

    const launch = (x, y, big = false) => {
      rockets.push({ fromX: x + between(-40, 40), x, y, big, age: 0, color: pick(COLORS) })
    }

    const burst = ({ x, y, big, color }) => {
      const count = big ? 170 : 85
      const power = (big ? 0.5 : 0.3) * Math.min(1, 0.7 + width / 3000)
      const second = pick(COLORS)
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + between(-0.05, 0.05)
        const speed = power * between(0.35, 1)
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          age: 0,
          life: between(1200, big ? 2600 : 2100),
          color: i % 3 ? color : second,
          size: between(2, big ? 4.2 : 3.4),
        })
      }
    }

    const box = targetRef.current?.getBoundingClientRect()
    launch(box ? box.left + box.width / 2 : width / 2, box ? box.top + box.height / 2 : height / 3, true)

    let frame
    let elapsed = 0
    let nextLaunch = 1300
    let side = 0
    let last = performance.now()

    const tick = (now) => {
      const step = Math.min(now - last, 250)
      last = now
      elapsed += step
      ctx.clearRect(0, 0, width, height)

      if (elapsed > nextLaunch && elapsed < SHOW_MS) {
        // Alternate sides so the crackers frame the photo.
        side = 1 - side
        launch(width * (side ? between(0.06, 0.32) : between(0.68, 0.94)), height * between(0.08, 0.42))
        nextLaunch = elapsed + (elapsed < 9000 ? between(350, 750) : between(1300, 2400))
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const rocket = rockets[i]
        rocket.age += step
        const position = (age) => {
          const t = Math.min(1, Math.max(0, age / ROCKET_MS))
          const eased = 1 - (1 - t) ** 2
          return [rocket.fromX + (rocket.x - rocket.fromX) * eased, height + (rocket.y - height) * eased]
        }
        if (rocket.age >= ROCKET_MS) {
          rockets.splice(i, 1)
          burst(rocket)
          continue
        }
        ctx.globalAlpha = 0.9
        ctx.strokeStyle = '#ffd48a'
        ctx.lineWidth = rocket.big ? 4 : 2.5
        ctx.beginPath()
        ctx.moveTo(...position(rocket.age - 90))
        ctx.lineTo(...position(rocket.age))
        ctx.stroke()
      }

      sparks = sparks.filter((spark) => (spark.age += step) < spark.life)
      for (const spark of sparks) {
        const drag = 0.9985 ** step
        spark.vx *= drag
        spark.vy = spark.vy * drag + 0.00016 * step
        spark.x += spark.vx * step
        spark.y += spark.vy * step
        ctx.globalAlpha = (1 - spark.age / spark.life) ** 0.5
        ctx.strokeStyle = spark.color
        ctx.lineWidth = spark.size
        ctx.beginPath()
        ctx.moveTo(spark.x - spark.vx * 120, spark.y - spark.vy * 120)
        ctx.lineTo(spark.x, spark.y)
        ctx.stroke()
      }

      if (elapsed < SHOW_MS || rockets.length || sparks.length) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [targetRef])

  return <canvas className="fireworks" ref={canvasRef} aria-hidden="true" />
}
