import { useEffect, useId, useLayoutEffect, useRef } from 'react'
import styles from './Window.module.css'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Transform that makes the window sit exactly over the icon it was opened from.
function iconTransform(windowEl, iconEl) {
  const w = windowEl.getBoundingClientRect()
  const i = iconEl.getBoundingClientRect()
  return `translate(${i.left - w.left}px, ${i.top - w.top}px) scale(${i.width / w.width}, ${i.height / w.height})`
}

export default function Window({ title, origin, onClose, children }) {
  const ref = useRef(null)
  const closing = useRef(false)
  const titleId = useId()
  const zooms = Boolean(origin) && !reducedMotion()

  // macOS-style open: the window grows out of the icon that was clicked.
  useLayoutEffect(() => {
    if (!zooms) return
    const animation = ref.current.animate(
      [
        { transform: iconTransform(ref.current, origin), opacity: 0 },
        { opacity: 1, offset: 0.3 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 380, easing: 'cubic-bezier(0.2, 0.85, 0.25, 1)' },
    )
    return () => animation.cancel()
  }, [zooms, origin])

  useEffect(() => {
    ref.current?.focus()
  }, [])

  // Closing shrinks the window back into its icon, then unmounts it.
  const close = () => {
    if (closing.current) return
    closing.current = true
    if (!zooms || !origin.isConnected) return onClose()
    const animation = ref.current.animate(
      [
        { transform: 'none', opacity: 1 },
        { opacity: 1, offset: 0.7 },
        { transform: iconTransform(ref.current, origin), opacity: 0 },
      ],
      { duration: 280, easing: 'cubic-bezier(0.5, 0, 0.75, 0.2)', fill: 'forwards' },
    )
    animation.onfinish = onClose
  }

  const onKeyDown = (event) => {
    if (event.key === 'Escape') close()
  }

  return (
    <div className={styles.layer}>
      <section
        ref={ref}
        className={`${styles.window} ${zooms ? styles.zooms : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
      >
        <header className={styles.titleBar}>
          <div className={styles.lights}>
            <button type="button" className={`${styles.light} ${styles.red}`} onClick={close} aria-label="Close window" />
            <span className={`${styles.light} ${styles.yellow}`} aria-hidden="true" />
            <span className={`${styles.light} ${styles.green}`} aria-hidden="true" />
          </div>
          <p id={titleId} className={styles.title}>{title}</p>
          <button type="button" className={styles.close} onClick={close} aria-label="Close window">
            <svg viewBox="0 0 14 14" className={styles.closeIcon} aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        </header>
        <header className={styles.mobileHeader}>
          <button type="button" className={styles.back} onClick={close} aria-label="Back to desktop">
            <svg viewBox="0 0 10 18" className={styles.backIcon} aria-hidden="true">
              <path d="M9 1L1 9l8 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className={styles.mobileTitle} aria-hidden="true">{title}</p>
        </header>
        <div className={styles.content}>{children}</div>
      </section>
    </div>
  )
}
