/**
 * Navbar.jsx — Top navigation bar (logo, links, order buttons, sign-in)
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * 1. What it renders
 *    A sticky site header: brand logo, page links (Home, Menu, Locations…),
 *    "Order Pickup / Delivery" buttons, and either "Sign In" or the user's first name.
 *
 * 2. Where it is used (parent components)
 *    Imported at the top of almost every page:
 *      Home.jsx, Menu.jsx, Login.jsx, Profile.jsx, Checkout.jsx,
 *      Locations.jsx, Catering.jsx, WeekendBuffet.jsx
 *
 * 3. Props it accepts
 *    None — this component takes no props.
 *    Example: <Navbar />   ← no attributes needed
 *
 * 4. Key React concepts used
 *    - useState      → tracks whether the mobile hamburger menu is open (expanded)
 *    - useAuth()     → reads isLoggedIn + user from AuthContext (shared login state)
 *    - useNavigate() → programmatic navigation when user clicks Order Pickup/Delivery
 *    - Link          → React Router links that change URL without full page reload
 *    - Conditional   → {isLoggedIn ? <Profile link> : <Sign In link>}
 *
 * Demo flow:
 *   Guest visits Home → Navbar shows "Sign In"
 *   User logs in      → Navbar shows their first name → link goes to /profile
 *   Order Delivery    → saves order type → navigates to /menu?order=delivery
 */

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Navbar as BootstrapNavbar,
  Nav,
  Container,
  Button,
} from 'react-bootstrap'
import { useAuth } from '../../context/AuthContext'
import { setOrderType } from '../../utils/orderPreferences'
import './Navbar.css'

function Navbar() {
  const navigate = useNavigate()
  const { isLoggedIn, user } = useAuth()
  const [expanded, setExpanded] = useState(false)

  const handleNavClick = () => setExpanded(false)

  const scrollToTop = () => {
    window.scrollTo(0, 0)
  }

  // Save pickup vs delivery choice, close mobile menu, then go to Menu page.
  const startOrder = (type) => {
    setOrderType(type)
    handleNavClick()
    navigate(`/menu?order=${type}`)
  }

  return (
    <header className="site-header">
      <BootstrapNavbar
        expand="lg"
        expanded={expanded}
        onToggle={setExpanded}
        className="main-navbar"
        variant="light"
      >
        <Container fluid className="navbar-container">
          <div className="brand-wrapper">
            <BootstrapNavbar.Brand as={Link} to="/" className="brand-logo" onClick={scrollToTop}>
              Indus Valley Resturant
            </BootstrapNavbar.Brand>
          </div>

          <BootstrapNavbar.Toggle aria-controls="main-nav" />

          <BootstrapNavbar.Collapse id="main-nav" className="navbar-menu">
            <Nav className="nav-links">
              <Nav.Link as={Link} to="/" onClick={() => { handleNavClick(); scrollToTop() }}>
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/menu" onClick={handleNavClick}>
                Menu
              </Nav.Link>
              <Nav.Link as={Link} to="/locations" onClick={handleNavClick}>
                Locations
              </Nav.Link>
              <Nav.Link as={Link} to="/catering" onClick={handleNavClick}>
                Catering
              </Nav.Link>
              <Nav.Link as={Link} to="/#eclub" onClick={handleNavClick}>
                Join eClub
              </Nav.Link>
              {/* Conditional render: show profile link with first name, or Sign In */}
              {isLoggedIn ? (
                <Nav.Link as={Link} to="/profile" onClick={handleNavClick}>
                  {user?.name?.split(' ')[0] || 'Profile'}
                </Nav.Link>
              ) : (
                <Nav.Link as={Link} to="/login" onClick={handleNavClick}>
                  Sign In
                </Nav.Link>
              )}
            </Nav>

            <div className="nav-actions">
              <Button
                variant="outline-dark"
                className="order-btn"
                onClick={() => startOrder('pickup')}
              >
                Order Pickup
              </Button>
              <Button
                className="order-btn order-btn-primary"
                onClick={() => startOrder('delivery')}
              >
                Order Delivery
              </Button>
            </div>
          </BootstrapNavbar.Collapse>
        </Container>
      </BootstrapNavbar>
    </header>
  )
}

export default Navbar
