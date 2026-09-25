import { useEffect, useRef } from 'react'
import DesktopIcon from './DesktopIcon.jsx'
import Dock from './Dock.jsx'
import { projects, DESKTOP_FRAME } from '../data/projects.js'
import styles from './Desktop.module.css'

export default function Desktop({ inert, onOpen }) {
  const ref = useRef(null)

  // React 18 doesn't pass `inert` through, so set it directly.
  useEffect(() => {
    ref.current?.toggleAttribute('inert', inert)
  }, [inert])

  return (
    <main ref={ref} className={styles.desktop}>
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
            <DesktopIcon project={project} onOpen={onOpen} />
          </li>
        ))}
      </ul>
      <Dock onOpen={onOpen} />
    </main>
  )
}
