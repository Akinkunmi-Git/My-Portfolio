import { useEffect, useId, useLayoutEffect, useRef } from 'react'
import styles from './Window.module.css'

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Transform that makes the window sit exactly over the icon it was opened from.
function iconTransform(windowEl, iconEl) {
  const w = windowEl.getBoundingClientRect()
  const i = iconEl.getBoundingClientRect()
  return `translate(${i.left - w.left}px, ${i.top - w.top}px) scale(${i.width / w.width}, ${i.height / w.height})`
}

// Each window opened while others are showing steps this far down and to the right.
const CASCADE_STEP = 28

// `width` (design px) gives a narrower window that is only as tall as its content; `showTitle` hides the title-bar text.
// `position` ({ left, top }) opens the window at a set spot instead of centred.
// `closeRequest` changing asks the window to close (e.g. its dock/desktop icon was clicked again).
export default function Window({ closeRequest, title, width, minWidth = 0, height, maxHeight, position, showTitle = true, origin, cascade = 0, zIndex, active, onFocus, onClose, children }) {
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

  // Only react to close requests made after this window opened — a count left over
  // from an earlier visit would otherwise close a freshly reopened window at once.
  const initialCloseRequest = useRef(closeRequest)
  useEffect(() => {
    if (closeRequest !== initialCloseRequest.current) close()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closeRequest])

  const onKeyDown = (event) => {
    if (event.key === 'Escape') close()
  }

  // Clicking empty space outside every window closes it. Clicks on other windows,
  // desktop icons, the dock or links are left alone, so they keep their own behaviour.
  const closeRef = useRef(close)
  closeRef.current = close
  useEffect(() => {
    const onOutside = (event) => {
      if (event.button !== 0) return
      if (event.target.closest('[role="dialog"], button, a, [role="button"], [role="link"]')) return
      closeRef.current()
    }
    document.addEventListener('pointerdown', onOutside)
    return () => document.removeEventListener('pointerdown', onOutside)
  }, [])

  // Drag by the title bar, like a macOS window. Uses the `translate` property so it
  // doesn't fight the zoom animation, which runs on `transform`.
  const start = (cascade % 8) * CASCADE_STEP
  const offset = useRef({ x: start, y: start })
  const drag = useRef(null)

  const onDragStart = (event) => {
    if (event.button !== 0 || event.target.closest('button')) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      from: { ...offset.current },
      rect: ref.current.getBoundingClientRect(),
    }
  }

  const onDragMove = (event) => {
    if (!drag.current) return
    const { x, y, from, rect } = drag.current
    // Keep the title bar reachable: at least 100px of the window stays on screen.
    const left = clamp(rect.left + event.clientX - x, 100 - rect.width, window.innerWidth - 100)
    const top = clamp(rect.top + event.clientY - y, 0, window.innerHeight - 40)
    offset.current = { x: from.x + left - rect.left, y: from.y + top - rect.top }
    ref.current.style.translate = `${offset.current.x}px ${offset.current.y}px`
  }

  const onDragEnd = () => {
    drag.current = null
  }

  return (
    <div className={styles.layer} style={{ zIndex }} data-window-layer>
      <section
        ref={ref}
        className={`${styles.window} ${width ? styles.compact : ''} ${position ? styles.placed : ''} ${zooms ? styles.zooms : ''} ${active ? '' : styles.inactive}`}
        style={{
          translate: `${start}px ${start}px`,
          // `minWidth` (px) keeps small windows wide enough on smaller laptops.
          ...(width && { '--window-max-w': `max(calc(${width} * var(--u)), ${minWidth}px)` }),
          ...(maxHeight && { '--window-max-h': maxHeight }),
          ...(height && { '--window-h': height }),
          ...(position && { '--window-left': position.left, '--window-top': position.top }),
        }}
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        onPointerDownCapture={onFocus}
        onFocus={onFocus}
      >
        <header
          className={styles.titleBar}
          onPointerDown={onDragStart}
          onPointerMove={onDragMove}
          onPointerUp={onDragEnd}
          onPointerCancel={onDragEnd}
        >
          <div className={styles.lights}>
            <button type="button" className={`${styles.light} ${styles.red}`} onClick={close} aria-label="Close window" />
            <span className={`${styles.light} ${styles.yellow}`} aria-hidden="true" />
            <span className={`${styles.light} ${styles.green}`} aria-hidden="true" />
          </div>
          <p id={titleId} className={styles.title} style={showTitle ? undefined : { visibility: 'hidden' }}>{title}</p>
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
          {/* Small windows on phones float as cards with just a close button. */}
          <button type="button" className={styles.mobileClose} onClick={close} aria-label="Close window">
            <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        </header>
        <div className={styles.content}>{children}</div>
      </section>
    </div>
  )
}
