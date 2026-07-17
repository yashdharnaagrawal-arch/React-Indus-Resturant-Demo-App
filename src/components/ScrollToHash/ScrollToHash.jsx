/**
 * ScrollToHash.jsx — Invisible helper that smooth-scrolls to URL hash sections
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * 1. What it renders
 *    Nothing visible — returns null. It only runs side effects (scrolling).
 *
 * 2. Where it is used (parent components)
 *    App.jsx — placed once at the top level so it works on every route:
 *      <ScrollToHash />
 *      <Routes>…</Routes>
 *
 * 3. Props it accepts
 *    None — this component takes no props.
 *    Example: <ScrollToHash />   ← no attributes needed
 *
 * 4. Key React concepts used
 *    - useLocation() → reads current URL pathname + hash (e.g. /#eclub)
 *    - useEffect     → runs scroll logic whenever pathname or hash changes
 *    - return null     → valid pattern for "logic-only" components (no UI)
 *
 * Demo flow:
 *   Footer link "Sign Up for eClub" → URL becomes /#eclub
 *   ScrollToHash detects hash change → finds element id="eclub" → smooth scrolls to it
 *   Navbar "Home" from Menu → URL becomes / (no hash) → scrolls to top of page
 */

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // Strip "#" from URL hash so we can pass it to getElementById (e.g. "#eclub" → "eclub").
      const id = hash.replace('#', '')
      const scrollToTarget = () => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }
       // Wait for React to render the page first
       const timer = setTimeout(scrollToTarget, 100)

       return () => clearTimeout(timer)
    }

    // No hash — reset scroll when navigating to a new page (e.g. Home from Menu).
    window.scrollTo(0, 0)
    return undefined
  }, [pathname, hash])

  return null
}

export default ScrollToHash
