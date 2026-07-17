/**
 * WeekendBuffet.jsx — Weekend buffet promo (stations, pricing, how-to)
 *
 * BEGINNER GUIDE — how this page fits together:
 *
 * 1. URL route: "/weekend-buffet"
 * 2. What the user sees: buffet hero, food stations, pricing tiers, 4-step guide, FAQ
 * 3. Main imports:
 *    - react-bootstrap (Accordion, Button, etc.) → FAQ + responsive grid
 *    - Link (react-router-dom)  → links to /locations and /menu (no cart on this page)
 *    - IntersectionObserver     → animates station cards when scrolled into view
 *    - Navbar, Footer           → shared site chrome
 * 4. Simple user flow:
 *    Home → "How To Get One" promo link → Weekend Buffet → "Find a Location"
 *    → /locations → pick franchise → dine-in buffet (separate from online cart flow)
 *
 * Demo flow:
 *   Home → Weekend Buffet → Find a Location → Order from Menu (à la carte any day)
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
import './WeekendBuffet.css'

const OG_MARKETING = 'https://media.olivegarden.com/en_us/images/marketing'

const STATIONS = [
  {
    icon: '🔥',
    title: 'Tandoor Station',
    items: ['Paneer Tikka', 'Chicken Tikka', 'Seekh Kebab', 'Garlic Naan'],
  },
  {
    icon: '🍛',
    title: 'Curry Spread',
    items: ['Butter Chicken', 'Lamb Vindaloo', 'Dal Makhani', 'Chana Masala'],
  },
  {
    icon: '🍚',
    title: 'Rice & Breads',
    items: ['Chicken Biryani', 'Jeera Rice', 'Assorted Naan', 'Tandoori Roti'],
  },
  {
    icon: '🍮',
    title: 'Dessert Bar',
    items: ['Gulab Jamun', 'Kheer', 'Rasmalai', 'Masala Chai'],
  },
]

const PRICING = [
  { label: 'Adults (13+)', price: '$24.99', note: 'Unlimited refills' },
  { label: 'Kids (5–12)', price: '$12.99', note: 'One complimentary drink' },
  { label: 'Seniors (65+)', price: '$19.99', note: 'Valid ID required' },
  { label: 'Kids under 5', price: 'Free', note: 'With paying adult' },
]

// Step cards link to /locations or /menu — buffet is dine-in; menu is for à la carte orders.
const STEPS = [
  {
    step: '01',
    title: 'Pick a location',
    text: 'Use our Locations page to find the nearest Indus Valley franchise.',
    link: '/locations',
    linkLabel: 'Find locations',
  },
  {
    step: '02',
    title: 'Choose your day',
    text: 'The buffet runs every Friday, Saturday, and Sunday — lunch and dinner.',
    link: null,
  },
  {
    step: '03',
    title: 'Walk in or reserve',
    text: 'Walk-ins welcome. For groups of 8+, call ahead to reserve your table.',
    link: null,
  },
  {
    step: '04',
    title: 'Enjoy unlimited flavors',
    text: 'Grab a plate and explore every station — tandoor, curries, breads & desserts.',
    link: '/menu',
    linkLabel: 'Preview menu items',
  },
]

function WeekendBuffet() {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef(null)

  // Scroll animation — station cards fade in when the spread section scrolls into view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.12 },
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="buffet-page">
      <Navbar />

      <section className="buffet-hero">
        <div className="buffet-hero-bg" aria-hidden="true" />
        <Container className="buffet-hero-content text-center">
          <Badge bg="danger" className="buffet-hero-badge anim-buffet-in">
            Limited Weekends
          </Badge>
          <h1 className="buffet-hero-title anim-buffet-in anim-buffet-delay-1">
            The Legendary
            <br />
            <em>Weekend Buffet</em>
          </h1>
          <p className="buffet-hero-sub anim-buffet-in anim-buffet-delay-2">
            Unlimited tandoor specialties, aromatic curries, fresh naan, and
            decadent desserts — every Friday through Sunday.
          </p>
          <div className="buffet-hero-meta anim-buffet-in anim-buffet-delay-3">
            <span>Fri – Sun</span>
            <span>11:30 AM – 9:30 PM</span>
            <span>All locations</span>
          </div>
        </Container>
      </section>

      <section className="buffet-intro">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={6}>
              <div className="buffet-intro-media anim-buffet-in">
                <img
                  src={`${OG_MARKETING}/og-project-viva-hp-bg.png`}
                  alt="Indus Valley weekend buffet spread"
                />
              </div>
            </Col>
            <Col lg={6}>
              <p className="buffet-eyebrow anim-buffet-in">What&apos;s Back</p>
              <h2 className="buffet-section-title anim-buffet-in anim-buffet-delay-1">
                A feast for the whole family
              </h2>
              <p className="buffet-body anim-buffet-in anim-buffet-delay-2">
                Our legendary weekend buffet returns with everything you love —
                sizzling tandoor dishes straight from the clay oven, slow-simmered
                curries, fragrant biryanis, and a dessert bar to end on a sweet note.
                Come hungry. Leave happy.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section
        ref={sectionRef}
        className={`buffet-stations${visible ? ' is-visible' : ''}`}
      >
        <Container>
          <div className="text-center buffet-section-head">
            <p className="buffet-eyebrow">The Spread</p>
            <h2>Four stations, endless refills</h2>
          </div>
          <Row className="g-4">
            {STATIONS.map((station, i) => (
              <Col key={station.title} sm={6} lg={3}>
                <article
                  className="buffet-station-card"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <span className="buffet-station-icon" aria-hidden="true">
                    {station.icon}
                  </span>
                  <h3>{station.title}</h3>
                  <ul>
                    {station.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="buffet-pricing">
        <Container>
          <div className="text-center buffet-section-head">
            <p className="buffet-eyebrow">Pricing</p>
            <h2>Simple, all-you-can-eat rates</h2>
          </div>
          <Row className="g-3 justify-content-center">
            {PRICING.map((tier) => (
              <Col key={tier.label} xs={6} md={3}>
                <div className="buffet-price-card">
                  <span className="buffet-price-label">{tier.label}</span>
                  <span className="buffet-price-amount">{tier.price}</span>
                  <span className="buffet-price-note">{tier.note}</span>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="buffet-how">
        <Container>
          <div className="text-center buffet-section-head">
            <p className="buffet-eyebrow">How To Get One</p>
            <h2>Your buffet in 4 easy steps</h2>
          </div>
          <Row className="g-4">
            {STEPS.map((item, i) => (
              <Col key={item.step} md={6} lg={3}>
                <article
                  className="buffet-step-card anim-buffet-in"
                  style={{ animationDelay: `${0.1 + i * 0.1}s` }}
                >
                  <span className="buffet-step-num">{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.link && (
                    <Link to={item.link} className="buffet-step-link">
                      {item.linkLabel} →
                    </Link>
                  )}
                </article>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="buffet-faq">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8}>
              <div className="text-center buffet-section-head">
                <p className="buffet-eyebrow">Good to Know</p>
                <h2>Buffet FAQ</h2>
              </div>
              <Accordion flush className="buffet-accordion">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>When is the buffet available?</Accordion.Header>
                  <Accordion.Body>
                    Every Friday, Saturday, and Sunday from 11:30 AM to 9:30 PM at
                    participating Indus Valley locations.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                  <Accordion.Header>Do I need a reservation?</Accordion.Header>
                  <Accordion.Body>
                    Walk-ins are always welcome. For parties of 8 or more, we
                    recommend calling your local restaurant to reserve a table.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                  <Accordion.Header>Are drinks included?</Accordion.Header>
                  <Accordion.Body>
                    Soft drinks and masala chai are included. Alcoholic beverages
                    and specialty lassi are available à la carte.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="3">
                  <Accordion.Header>Can I use coupons on the buffet?</Accordion.Header>
                  <Accordion.Body>
                    eClub coupons apply to à la carte orders only. The weekend buffet
                    is already priced as our best value offer.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="buffet-cta">
        <Container className="text-center">
          <h2>Ready for the legendary spread?</h2>
          <p>Find your nearest location or order from our regular menu any day.</p>
          <div className="buffet-cta-btns">
            <Button as={Link} to="/locations" className="buffet-btn-primary">
              Find a Location
            </Button>
            <Button as={Link} to="/menu" variant="outline-light" className="buffet-btn-outline">
              Order from Menu
            </Button>
          </div>
        </Container>
      </section>

      <Footer />
    </div>
  )
}

export default WeekendBuffet
