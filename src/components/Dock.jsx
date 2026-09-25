import { Fragment } from 'react'
import { dockItems } from '../data/dock.js'
import styles from './Dock.module.css'

export default function Dock({ onOpen }) {
  return (
    <nav className={styles.dock} aria-label="Dock">
      {dockItems.map((item) => (
        <Fragment key={item.id}>
          <DockItem item={item} onOpen={onOpen} />
          {item.dividerAfter && <span className={styles.divider} aria-hidden="true" />}
        </Fragment>
      ))}
    </nav>
  )
}

function DockItem({ item, onOpen }) {
  const content = (
    <>
      <img src={item.icon} alt="" width="66" height="66" draggable="false" />
      <span className={styles.tooltip}>{item.name}</span>
    </>
  )

  if (item.type === 'link') {
    return item.url ? (
      <a className={styles.item} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${item.name} (opens in a new tab)`}>
        {content}
      </a>
    ) : (
      <span className={styles.item} role="link" aria-disabled="true" aria-label={`${item.name} (link not added yet)`}>
        {content}
      </span>
    )
  }

  return (
    <button
      type="button"
      className={styles.item}
      onClick={(event) => onOpen(item.id, event.currentTarget.querySelector('img'))}
      aria-label={item.name}
    >
      {content}
    </button>
  )
}
