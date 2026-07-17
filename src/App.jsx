/**
 * App.jsx — APP SHELL & ROUTER (traffic controller)
 *
 * BEGINNER GUIDE
 * ─────────────────────────────────────────────────────────────────────────────
 * Purpose:
 *   Loaded by main.jsx. This component decides WHICH page to show based on
 *   the URL in the browser (React Router). It also mounts site-wide widgets
 *   that appear on every page.
 *
 * URL → Page mapping:
 *   /                 → Home
 *   /menu             → Menu
 *   /login            → Login
 *   /profile          → Profile
 *   /locations        → Locations
 *   /catering         → Catering
 *   /weekend-buffet   → WeekendBuffet
 *   /checkout         → Checkout
 *
 * Always-visible pieces (outside <Routes>):
 *   • ScrollToHash — scrolls to #section anchors on the Home page
 *   • HelpChat — floating help chat widget
 *
 * Styles: imported from App.css (minimal layout helpers).
 */

import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import Menu from './pages/Menu/Menu'
import Login from './pages/Login/Login'
import Profile from './pages/Profile/Profile'
import Checkout from './pages/Checkout/Checkout'
import Locations from './pages/Locations/Locations'
import Catering from './pages/Catering/Catering'
import WeekendBuffet from './pages/WeekendBuffet/WeekendBuffet'
import HelpChat from './components/HelpChat/HelpChat'
import ScrollToHash from './components/ScrollToHash/ScrollToHash'
import './App.css'

function App() {
  return (
    <>
      <ScrollToHash />
      <HelpChat />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/catering" element={<Catering />} />
        <Route path="/weekend-buffet" element={<WeekendBuffet />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </>
  )
}

// export default makes this component importable in other files (main.jsx)
export default App
