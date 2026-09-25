import styles from './DesktopIcon.module.css'

export default function DesktopIcon({ project, onOpen }) {
  return (
    <button type="button" className={styles.icon} onClick={() => onOpen(project.id)}>
      <span className={styles.thumb}>
        <img src={project.thumbnail} alt="" width="80" height="56" draggable="false" />
      </span>
      <span className={styles.label}>{project.label}</span>
    </button>
  )
}
