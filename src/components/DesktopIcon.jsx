import { useRef } from 'react'
import styles from './DesktopIcon.module.css'

export default function DesktopIcon({ project, selected, onSelect, onOpen }) {
  const thumb = useRef(null)

  return (
    <button
      type="button"
      className={`${styles.icon} ${selected ? styles.selected : ''}`}
      onPointerDown={() => onSelect(project.id)}
      onClick={() => {
        onSelect(project.id)
        onOpen(project.id, thumb.current)
      }}
    >
      <span className={styles.thumb}>
        <img ref={thumb} src={project.thumbnail} alt="" width="80" height="56" draggable="false" />
      </span>
      <span className={styles.label}>{project.label}</span>
    </button>
  )
}
