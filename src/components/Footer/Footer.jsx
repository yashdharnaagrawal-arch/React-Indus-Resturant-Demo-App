/**
 * Footer.jsx — Bottom site footer (link columns, brand, legal text)
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * 1. What it renders
 *    A multi-column footer at the bottom of the page: Menus, Smart Dining,
 *    Buy Online, About Us, Careers, and Find sections, plus legal links and copyright.
 *
 * 2. Where it is used (parent components)
 *    Placed at the bottom of the same pages that use Navbar:
 *      Home.jsx, Menu.jsx, Login.jsx, Profile.jsx, Checkout.jsx,
 *      Locations.jsx, Catering.jsx, WeekendBuffet.jsx
 *
 * 3. Props it accepts
 *    None — this component takes no props.
 *    Example: <Footer />   ← no attributes needed
 *
 * 4. Key React concepts used
 *    - Static data     → FOOTER_LINKS and LEGAL_LINKS objects defined outside the component
 *    - .map()          → loops over link groups and individual links to build JSX lists
 *    - Link            → React Router navigation (some links go to /menu, others to home sections)
 *    - Object.entries  → turns { "Menus": [...], "About Us": [...] } into pairs for mapping
 *
 * Demo flow:
 *   User scrolls to bottom of Home → clicks "Order Pickup" → goes to /menu?order=pickup
 *   User clicks "Sign Up for eClub" → goes to /#eclub (Home section, smooth scroll via ScrollToHash)
 */

import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { homeSectionTo } from '../../utils/homeLinks'
import './Footer.css'

const ROUTE_LINKS = {
  '#catering': '/catering',
  '#locations': '/locations',
  '#order-pickup': '/menu?order=pickup',
  '#order-delivery': '/menu?order=delivery',
}

// Hash links like #catering become real routes; others use homeSectionTo for /#section URLs.
function footerLinkTo(href) {
  return ROUTE_LINKS[href] ?? homeSectionTo(href)
}

const FOOTER_LINKS = {
  Menus: [
    { label: 'Specials', href: '#specials' },
    { label: 'Appetizers', href: '#appetizers' },
    { label: 'Curries & Entrées', href: '#entrees' },
    { label: 'Biryani & Rice', href: '#biryani' },
    { label: 'Desserts', href: '#desserts' },
    { label: 'Catering', href: '#catering' },
  ],
  'Smart Dining': [
    { label: 'Nutrition', href: '#nutrition' },
    { label: 'Food Allergies', href: '#allergies' },
    { label: 'Gluten Sensitive', href: '#gluten' },
    { label: 'Vegetarian & Vegan', href: '#vegetarian' },
  ],
  'Buy Online': [
    { label: 'Menu', href: '/menu' },
    { label: 'Order Pickup', href: '#order-pickup' },
    { label: 'Order Delivery', href: '#order-delivery' },
    { label: 'Order Catering', href: '#catering' },
    { label: 'Gift Cards', href: '#gift-cards' },
    { label: 'Check Gift Card Balance', href: '#gift-card-balance' },
  ],
  'About Us': [
    { label: 'About Us', href: '#about' },
    { label: 'Community', href: '#community' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Sign Up for eClub', href: '#eclub' },
    { label: 'Contact Us', href: '#contact' },
  ],
  Careers: [
    { label: 'Careers', href: '#careers' },
    { label: 'Apply Now', href: '#apply' },
    { label: 'Inclusion & Diversity', href: '#diversity' },
  ],
  Find: [
    { label: 'Location Search', href: '#locations' },
    { label: 'Join Waitlist', href: '#waitlist' },
    { label: 'New Locations', href: '#new-locations' },
    { label: 'Contact Us', href: '#contact' },
  ],
}

const LEGAL_LINKS = [
  { label: 'Terms of Use', href: '#terms' },
  { label: 'Privacy Notice', href: '#privacy' },
  { label: 'Accessibility Statement', href: '#accessibility' },
  { label: 'Your Privacy Choices', href: '#privacy-choices' },
  { label: 'Site Map', href: '#sitemap' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <Row className="footer-links-row">
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <Col key={heading} xs={6} sm={4} md={2} className="footer-col">
              <h4>{heading}</h4>
              <ul>
                {links.map((link) => (
                  <li key={link.label}>
                    {/* Absolute paths (/menu) pass through; hash links (#specials) get converted */}
                    <Link
                      to={
                        link.href.startsWith('/')
                          ? link.href
                          : footerLinkTo(link.href)
                      }
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Col>
          ))}
        </Row>

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Indus Valley Resturant
          </Link>
        </div>

        <div className="footer-legal">
          <ul className="legal-links">
            {LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={footerLinkTo(link.href)}>{link.label}</Link>
              </li>
            ))}
          </ul>
          <p className="copyright">
            &copy; {new Date().getFullYear()} Indus Valley Resturant. All rights
            reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
