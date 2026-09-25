import { useEffect, useRef, useState } from 'react'
import DesktopIcon from './DesktopIcon.jsx'
import Dock from './Dock.jsx'
import { projects, DESKTOP_FRAME } from '../data/projects.js'
import styles from './Desktop.module.css'

export default function Desktop({ inert, onOpen }) {
  const ref = useRef(null)
  const [selectedId, setSelectedId] = useState(null)

  // React 18 doesn't pass `inert` through, so set it directly.
  useEffect(() => {
    ref.current?.toggleAttribute('inert', inert)
  }, [inert])

  // Like Finder, clicking empty desktop clears the selection.
  const onPointerDown = (event) => {
    if (!event.target.closest('button, a, [role="link"]')) setSelectedId(null)
  }

  return (
    <main ref={ref} className={styles.desktop} onPointerDown={onPointerDown}>
      <h1 className="visually-hidden">Akinkunmi Victor — Portfolio</h1>
      <ul className={styles.icons} aria-label="Projects">
        {projects.map((project) => (
          <li
            key={project.id}
            className={styles.slot}
            style={{
              '--x': `${(project.x / DESKTOP_FRAME.width) * 100}%`,
              '--y': `${(project.y / DESKTOP_FRAME.height) * 100}%`,
            }}
          >
            <DesktopIcon
              project={project}
              selected={selectedId === project.id}
              onSelect={setSelectedId}
              onOpen={onOpen}
            />
          </li>
        ))}
      </ul>
      <Dock onOpen={onOpen} />
    </main>
  )
}
