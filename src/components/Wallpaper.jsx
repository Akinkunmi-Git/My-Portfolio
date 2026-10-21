import { useEffect, useRef } from 'react'
import styles from './Wallpaper.module.css'

/*
  Neutral grey wallpaper with film grain.
  Moving the mouse shifts the light and shade at different depths (parallax)
  and brings up a soft glow under the cursor.
*/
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
      <div className={`${styles.blob} ${styles.highlight}`} />
      <div className={`${styles.blob} ${styles.shade}`} />
      <div className={`${styles.blob} ${styles.sheen}`} />
      {/* Portrait backdrop is switched off for now; to restore it, add back:
          <img className={styles.portrait} src="/assets/desktop/portrait-bg.webp" alt="" draggable="false" /> */}
      <div className={styles.glow} />
      <div className={styles.grain} />
    </div>
  )
}
