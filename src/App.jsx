import { useCallback, useEffect, useRef, useState } from 'react'
import Desktop from './components/Desktop.jsx'
import Window from './components/Window.jsx'
import CaseStudy from './components/CaseStudy.jsx'
import Placeholder from './components/Placeholder.jsx'
import AboutMe from './components/AboutMe.jsx'
import Notes from './components/Notes.jsx'
import { projects } from './data/projects.js'
import { dockItems } from './data/dock.js'

// Every openable window, keyed by the id used in the URL hash (e.g. #/smc-medical).
const windows = Object.fromEntries([
  ...projects.map((p) => [p.id, { title: p.title, caseStudy: p.caseStudy }]),
  ...dockItems.filter((d) => d.type === 'window').map((d) => [d.id, { title: d.name }]),
])

// Dock windows with their own designed content.
// About Me: ~57% of the screen tall, opening left of centre like the reference; wide enough for one-line details.
Object.assign(windows['about-me'], {
  Content: AboutMe,
  width: 680,
  minWidth: 540,
  maxHeight: '57vh',
  position: { left: '15.4vw', top: '25.4vh' },
  showTitle: false,
})

// Notes: ~73% of the screen tall at a fixed height, opening right of centre like the reference.
Object.assign(windows.notes, {
  Content: Notes,
  width: 1050,
  minWidth: 860,
  height: '73vh',
  position: { left: '37.9vw', top: '6.7vh' },
})

function idFromHash() {
  const id = window.location.hash.replace(/^#\/?/, '')
  return windows[id] ? id : null
}

// The URL always points at the front window, so it can be shared or reloaded.
function setHash(id) {
  history.replaceState(null, '', window.location.pathname + window.location.search + (id ? `#/${id}` : ''))
}

const bringToFront = (list, id) => [...list.filter((w) => w.id !== id), list.find((w) => w.id === id)]

export default function App() {
  // Open windows, back to front. Each remembers the icon it zoomed out of,
  // what to focus when it closes, and its step in the cascade.
  const [open, setOpen] = useState(() => {
    const id = idFromHash()
    return id ? [{ id, origin: null, returnFocus: null, cascade: 0 }] : []
  })
  const cascade = useRef(0)
  const openRef = useRef(open)
  openRef.current = open
  // Bumped per window to ask it to close itself (so it plays its zoom-back animation).
  const [closeRequests, setCloseRequests] = useState({})

  const openWindow = useCallback((id, originEl = null) => {
    // Clicking the icon of a window that's already open closes it again.
    if (originEl && openRef.current.some((w) => w.id === id)) {
      setCloseRequests((r) => ({ ...r, [id]: (r[id] || 0) + 1 }))
      return
    }
    const returnFocus = document.activeElement
    setOpen((list) => {
      if (list.some((w) => w.id === id)) return bringToFront(list, id)
      // Each new window steps down and right from the last; the cascade resets when the desktop is clear.
      const step = list.length ? cascade.current + 1 : 0
      cascade.current = step
      return [...list, { id, origin: originEl, returnFocus, cascade: step }]
    })
  }, [])

  const focusWindow = useCallback((id) => {
    setOpen((list) => (list[list.length - 1]?.id === id ? list : bringToFront(list, id)))
  }, [])

  const closeWindow = useCallback((id, returnFocus) => {
    setOpen((list) => list.filter((w) => w.id !== id))
    // Hand focus back to whatever opened it once the window has gone, for keyboard and
    // mouse users. Touch screens skip this, so the home screen comes back with nothing selected.
    if (window.matchMedia('(hover: none)').matches) {
      document.activeElement?.blur?.()
      return
    }
    requestAnimationFrame(() => returnFocus?.focus?.())
  }, [])

  const frontId = open[open.length - 1]?.id ?? null
  useEffect(() => setHash(frontId), [frontId])

  // A pasted link or edited URL opens (or raises) that window.
  useEffect(() => {
    const onHashChange = () => {
      const id = idFromHash()
      if (id) openWindow(id)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [openWindow])

  return (
    <>
      <Desktop onOpen={openWindow} />
      {open.map((w, index) => {
        const content = windows[w.id]
        return (
          <Window
            key={w.id}
            title={content.title}
            width={content.width}
            minWidth={content.minWidth}
            maxHeight={content.maxHeight}
            height={content.height}
            position={content.position}
            showTitle={content.showTitle}
            origin={w.origin}
            closeRequest={closeRequests[w.id]}
            cascade={w.cascade}
            zIndex={10 + index}
            active={index === open.length - 1}
            onFocus={() => focusWindow(w.id)}
            onClose={() => closeWindow(w.id, w.returnFocus)}
          >
            {content.Content ? (
              <content.Content />
            ) : content.caseStudy ? (
              <CaseStudy title={content.title} {...content.caseStudy} />
            ) : (
              <Placeholder title={content.title} />
            )}
          </Window>
        )
      })}
    </>
  )
}
