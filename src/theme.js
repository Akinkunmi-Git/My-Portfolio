import { useCallback, useEffect, useState } from 'react'

/*
  Light and dark mode. The theme lives on <html data-theme="…">; a small script in
  index.html sets it before the page draws, so there is no flash of the wrong theme.
  Visitors follow their device setting until they press the dock toggle; that choice
  is then remembered in this browser.
*/
const STORAGE_KEY = 'theme'
const STATUS_BAR = { light: '#ffffff', dark: '#1d2436' }

const systemTheme = () => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')

function storedTheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', STATUS_BAR[theme])
}

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || storedTheme() || systemTheme())

  useEffect(() => applyTheme(theme), [theme])

  // Follow the device setting while the visitor hasn't picked a theme themselves.
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (!storedTheme()) setTheme(systemTheme())
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Private mode or blocked storage: the switch still works for this visit.
      }
      return next
    })
  }, [])

  return { theme, toggle }
}
