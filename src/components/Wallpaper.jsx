import { useEffect, useRef } from 'react'
import styles from './Wallpaper.module.css'

/*
  Two wallpapers that cross-fade with the theme, both drifting and zooming very slowly
  and shifting a little with the mouse (parallax):
  - Light: sunset dunes, with a soft haze of blown sand drifting across.
  - Dark: night dunes, with twinkling stars.
  A faint glow follows the cursor in both. All motion is off for reduced-motion users.
*/

// Fixed star positions (percent of the screen, upper sky only) so they don't jump between renders.
const STARS = Array.from({ length: 34 }, (_, i) => {
  const r = (n) => ((Math.sin((i + 1) * n) * 10000) % 1 + 1) % 1
  return {
    left: `${(r(12.9898) * 100).toFixed(2)}%`,
    top: `${(r(78.233) * 38).toFixed(2)}%`,
    size: 1 + Math.round(r(39.425) * 1.5),
    delay: `${(r(4.17) * 6).toFixed(2)}s`,
    duration: `${(4 + r(9.31) * 5).toFixed(2)}s`,
  }
})

export default function Wallpaper() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onMove = (event) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--mx', (event.clientX / window.innerWidth).toFixed(3))
        el.style.setProperty('--my', (event.clientY / window.innerHeight).toFixed(3))
        el.dataset.active = ''
      })
    }
    const onLeave = () => delete el.dataset.active

    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div ref={ref} className={styles.wallpaper} aria-hidden="true">
      {/* Light: sunset dunes */}
      <div className={styles.light}>
        <div className={styles.parallax}>
          <picture className={styles.scene}>
            <source media="(max-aspect-ratio: 3/4)" srcSet="/assets/desktop/wallpaper-dunes-day-mobile.webp" />
            <img src="/assets/desktop/wallpaper-dunes-day.webp" alt="" draggable="false" />
          </picture>
        </div>
        <div className={styles.haze} />
        <div className={styles.dayShade} />
      </div>

      {/* Dark: night dunes */}
      <div className={styles.dark}>
        <div className={styles.parallax}>
          <picture className={styles.scene}>
            <source media="(max-aspect-ratio: 3/4)" srcSet="/assets/desktop/wallpaper-dunes-mobile.webp" />
            <img src="/assets/desktop/wallpaper-dunes.webp" alt="" draggable="false" />
          </picture>
        </div>
        <div className={styles.stars}>
          {STARS.map((s, i) => (
            <span
              key={i}
              style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay, animationDuration: s.duration }}
            />
          ))}
        </div>
        <div className={styles.vignette} />
      </div>

      <div className={styles.glow} />
    </div>
  )
}
