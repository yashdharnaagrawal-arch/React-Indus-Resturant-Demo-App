/**
 * main.jsx — APP ENTRY POINT (first JavaScript that runs)
 *
 * BEGINNER GUIDE
 * ─────────────────────────────────────────────────────────────────────────────
 * Purpose:
 *   index.html loads this file via <script type="module">. It bootstraps React
 *   and mounts the entire app into the <div id="root"> element.
 *
 * Startup flow:
 *   index.html → main.jsx → App.jsx → page component (Home, Menu, etc.)
 *
 * What gets loaded (in order):
 *   1. Bootstrap CSS — grid/layout utilities used across pages
 *   2. index.css — global theme (colors, fonts, cursor)
 *   3. App component — router + site-wide widgets
 *
 * Provider wrappers (order matters):
 *   StrictMode → BrowserRouter → AuthProvider → App
 *   • BrowserRouter enables URL-based navigation (<Link>, <Routes>)
 *   • AuthProvider lets any page call useAuth() for login state
 */

// React: core library for building UI with components
import { StrictMode } from 'react'

// React DOM: connects React to the real browser page (renders into HTML)
import { createRoot } from 'react-dom/client'

// React Router: enables page navigation via URLs (e.g. "/" shows Home)
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'

// Bootstrap CSS: pre-built styles for grid, spacing, responsive layout
import 'bootstrap/dist/css/bootstrap.min.css'

// Our global theme (colors, fonts) — applies to the whole site
import './index.css'

// Root component that defines which page to show
import App from './App.jsx'

// Mount React app into the <div id="root"> from index.html
createRoot(document.getElementById('root')).render(
  // StrictMode: helps catch bugs during development (dev-only checks)
  <StrictMode>
    {/* BrowserRouter: wraps app so <Link> and <Routes> work */}
    <BrowserRouter>
      {/*
        AuthProvider wraps the whole app so ANY page can call useAuth().
        Without this wrapper, Login/Navbar/Profile could not share login state.
        Order matters: AuthProvider must be OUTSIDE App (parent), not inside a page.
      */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
