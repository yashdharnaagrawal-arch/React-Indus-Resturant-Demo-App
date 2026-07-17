/**
 * Catering.jsx — Catering packages, FAQ, and quote CTAs (marketing page)
 *
 * BEGINNER GUIDE — how this page fits together:
 *
 * 1. URL route: "/catering"
 * 2. What the user sees: hero, highlight cards, package tiers (Silver/Gold/Platinum), FAQ
 * 3. Main imports:
 *    - react-bootstrap (Accordion, Button, etc.) → layout + FAQ accordion
 *    - Link (react-router-dom)  → CTAs to /menu and /locations (no cart/auth here)
 *    - IntersectionObserver     → scroll-triggered package card animations (useEffect)
 *    - Navbar, Footer           → shared site chrome
 * 4. Simple user flow:
 *    Home → Catering tile → browse packages → "Request Quote" or "Start Your Order"
 *    → /menu to build a regular order (catering quote is demo/marketing only)
 *
 * Demo flow:
 *   Home → Catering → Request Quote → Menu → add items → Checkout
 */

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Accordion,
  Badge,
  Button,
  Col,
  Container,
  Row,
} from 'react-bootstrap'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import './Catering.css'

// Static package tiers — rendered with .map(); CTAs link to /menu (no separate catering API).
const PACKAGES = [
  {
    id: 'silver',
    name: 'Silver Thali',
    price: 'From $18 / guest',
    guests: '20–50 guests',
    features: [
      '2 appetizers & 3 entrées',
      'Basmati rice & fresh naan',
      'Disposable serveware',
      '2-hour setup window',
    ],
    badge: null,
  },
  {
    id: 'gold',
    name: 'Gold Banquet',
    price: 'From $32 / guest',
    guests: '50–150 guests',
    features: [
      'Full appetizer & entrée spread',
      'Live tandoor station',
      'Dedicated service staff',
      'Premium linens & chafers',
      'Custom menu consultation',
    ],
    badge: 'Most Popular',
  },
  {
    id: 'platinum',
    name: 'Platinum Royal',
    price: 'From $55 / guest',
    guests: '150+ guests',
    features: [
      'Chef-attended tasting menu',
      'Live cooking stations',
      'Full bar mocktail pairing',
      'Event coordinator on-site',
      'Branded dessert display',
      'VIP green-room setup',
    ],
    badge: 'Premium',
  },
]

const HIGHLIGHTS = [
  {
    icon: '🍛',
    title: 'Authentic Flavors',
    text: 'Regional recipes from Punjab, Hyderabad, and coastal India — scaled for events.',
  },
  {
    icon: '👨‍🍳',
    title: 'Chef-Led Menus',
    text: 'Executive chefs craft bespoke menus for weddings, corporate galas, and private dining.',
  },
  {
    icon: '✨',
    title: 'White-Glove Service',
    text: 'From delivery to breakdown — our team handles every detail so you can host with ease.',
  },
  {
    icon: '🎉',
    title: 'Any Occasion',
    text: 'Birthdays, festivals, office lunches, and luxury weddings — we cater them all.',
  },
]

function Catering() {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef(null)

  // Scroll animation — when packages section enters viewport, add .is-visible for CSS fade-in.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.15 },
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="catering-page">
      <Navbar />

      <section className="catering-hero">
        <div className="catering-hero-glow" aria-hidden="true" />
        <Container className="text-center">
          <Badge bg="danger" className="catering-hero-badge anim-cat-in">
            Premium Catering
          </Badge>
          <h1 className="catering-hero-title anim-cat-in anim-cat-delay-1">
            Celebrate in
            <br />
            <em>Indus Valley Style</em>
          </h1>
          <p className="catering-hero-sub anim-cat-in anim-cat-delay-2">
            Elevated Indian catering for weddings, corporate events, and private
            celebrations — crafted by our chefs, served with elegance.
          </p>
          <div className="catering-hero-cta anim-cat-in anim-cat-delay-3">
            <Button as={Link} to="/menu" className="catering-btn-primary">
              Start Your Order
            </Button>
            <Button as={Link} to="/locations" variant="outline-dark" className="catering-btn-outline">
              Find a Location
            </Button>
          </div>
        </Container>
      </section>

      <section className="catering-highlights">
        <Container>
          <Row className="g-4">
            {HIGHLIGHTS.map((item, i) => (
              <Col key={item.title} md={6} lg={3}>
                <div
                  className="catering-highlight-card anim-cat-in"
                  style={{ animationDelay: `${0.1 + i * 0.1}s` }}
                >
                  <span className="catering-highlight-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section
        ref={sectionRef}
        className={`catering-packages${visible ? ' is-visible' : ''}`}
      >
        <Container>
          <div className="catering-section-head text-center">
            <p className="catering-eyebrow">Our Packages</p>
            <h2>Premium Catering Tiers</h2>
            <p>Choose a package or let us build a custom experience for your event.</p>
          </div>

          <Row className="g-4 justify-content-center">
            {PACKAGES.map((pkg, i) => (
              <Col key={pkg.id} md={6} lg={4}>
                <article
                  className={`catering-package-card catering-package-card--${pkg.id}`}
                  style={{ transitionDelay: `${i * 0.12}s` }}
                >
                  {pkg.badge && (
                    <Badge className="catering-package-badge">{pkg.badge}</Badge>
                  )}
                  <h3>{pkg.name}</h3>
                  <p className="catering-package-price">{pkg.price}</p>
                  <p className="catering-package-guests">{pkg.guests}</p>
                  <ul>
                    {pkg.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <Button
                    as={Link}
                    to="/menu"
                    className={`catering-package-btn${
                      pkg.id === 'gold' ? ' catering-package-btn--gold' : ''
                    }`}
                  >
                    Request Quote
                  </Button>
                </article>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="catering-faq">
        <Container>
          <div className="catering-section-head text-center">
            <p className="catering-eyebrow">FAQ</p>
            <h2>Catering Details</h2>
          </div>
          <Row className="justify-content-center">
            <Col lg={8}>
              <Accordion flush className="catering-accordion">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>How far in advance should I book?</Accordion.Header>
                  <Accordion.Body>
                    We recommend 2–4 weeks for standard events and 6–8 weeks for
                    weddings or large corporate functions. Rush orders may be available.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                  <Accordion.Header>Do you accommodate dietary restrictions?</Accordion.Header>
                  <Accordion.Body>
                    Yes — vegetarian, vegan, gluten-sensitive, and nut-free options are
                    available across all tiers. Notify us during menu consultation.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                  <Accordion.Header>What areas do you serve?</Accordion.Header>
                  <Accordion.Body>
                    We cater across Austin, Dallas, Plano, and Houston metro areas.
                    Use our Locations page to find your nearest franchise.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="3">
                  <Accordion.Header>Is setup and cleanup included?</Accordion.Header>
                  <Accordion.Body>
                    Gold and Platinum packages include full setup, service, and breakdown.
                    Silver includes delivery and basic setup.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="catering-cta-strip">
        <Container className="text-center">
          <h2>Ready to plan your event?</h2>
          <p>Speak with our catering team or browse the menu to get started.</p>
          <Button as={Link} to="/menu" className="catering-btn-primary catering-btn-lg">
            Explore Menu
          </Button>
        </Container>
      </section>

      <Footer />
    </div>
  )
}

export default Catering
