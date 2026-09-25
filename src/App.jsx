import { useCallback, useEffect, useRef, useState } from 'react'
import Desktop from './components/Desktop.jsx'
import Window from './components/Window.jsx'
import CaseStudy from './components/CaseStudy.jsx'
import Placeholder from './components/Placeholder.jsx'
import { projects } from './data/projects.js'
import { dockItems } from './data/dock.js'

// Every openable window, keyed by the id used in the URL hash (e.g. #/smc-medical).
const windows = Object.fromEntries([
  ...projects.map((p) => [p.id, { title: p.title, caseStudy: p.caseStudy }]),
  ...dockItems.filter((d) => d.type === 'window').map((d) => [d.id, { title: d.name }]),
])

function idFromHash() {
  const id = window.location.hash.replace(/^#\/?/, '')
  return windows[id] ? id : null
}

export default function App() {
  const [openId, setOpenId] = useState(idFromHash)
  const returnFocusTo = useRef(null)
  // The icon a window was opened from, so it can zoom out of (and back into) it.
  const origin = useRef({ id: null, el: null })

  useEffect(() => {
    const onHashChange = () => setOpenId(idFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const openWindow = useCallback((id, originEl = null) => {
    returnFocusTo.current = document.activeElement
    origin.current = { id, el: originEl }
    window.location.hash = `/${id}`
  }, [])

  const closeWindow = useCallback(() => {
    history.replaceState(null, '', window.location.pathname + window.location.search)
    setOpenId(null)
  }, [])

  // Return focus to whatever opened the window. Runs after Desktop has dropped `inert`.
  useEffect(() => {
    if (!openId && returnFocusTo.current) {
      returnFocusTo.current.focus?.()
      returnFocusTo.current = null
    }
  }, [openId])

  const current = openId ? windows[openId] : null

  return (
    <>
      <Desktop inert={Boolean(current)} onOpen={openWindow} />
      {current && (
        <Window
          key={openId}
          title={current.title}
          origin={origin.current.id === openId ? origin.current.el : null}
          onClose={closeWindow}
        >
          {current.caseStudy ? (
            <CaseStudy title={current.title} {...current.caseStudy} />
          ) : (
            <Placeholder title={current.title} />
          )}
        </Window>
      )}
    </>
  )
}
