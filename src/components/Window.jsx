import { useEffect, useId, useRef } from 'react'
import styles from './Window.module.css'

export default function Window({ title, onClose, children }) {
  const ref = useRef(null)
  const titleId = useId()

  useEffect(() => {
    ref.current?.focus()
  }, [])

  const onKeyDown = (event) => {
    if (event.key === 'Escape') onClose()
  }

  return (
    <div className={styles.layer}>
      <section
        ref={ref}
        className={styles.window}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={onKeyDown}
      >
        <header className={styles.titleBar}>
          <div className={styles.lights}>
            <button type="button" className={`${styles.light} ${styles.red}`} onClick={onClose} aria-label="Close window" />
            <span className={`${styles.light} ${styles.yellow}`} aria-hidden="true" />
            <span className={`${styles.light} ${styles.green}`} aria-hidden="true" />
          </div>
          <p id={titleId} className={styles.title}>{title}</p>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close window">
            <svg viewBox="0 0 14 14" className={styles.closeIcon} aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        </header>
        <div className={styles.content}>{children}</div>
      </section>
    </div>
  )
}
