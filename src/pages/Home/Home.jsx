/**
 * Home.jsx — HOMEPAGE (main landing page)
 *
 * BEGINNER GUIDE — how this page fits together:
 *
 * 1. URL route: "/" (see App.jsx — first Route in the list)
 * 2. What the user sees: hero video, eClub signup, promos, category tiles, footer
 * 3. Main imports:
 *    - useAuth()        → registerEclub(), eclubWelcome modal (AuthContext)
 *    - useNavigate()    → send user to /menu when they tap Order Pickup/Delivery
 *    - setOrderType()   → remembers pickup vs delivery (orderPreferences util)
 *    - homeSectionTo()  → turns "#eclub" hash links into same-page scroll URLs
 *    - Navbar, Footer, HeroVideo → shared layout pieces used on every page
 * 4. Simple user flow:
 *    User lands on Home → taps "Order Delivery" → startOrder('delivery')
 *    → setOrderType saves preference → navigate('/menu?order=delivery')
 *    → Menu page opens with delivery mode already selected
 *
 * Demo flow:
 *   Home → Order Pickup → Menu → add dishes → Checkout
 *   Home → eClub form → registerEclub() → welcome modal (see AuthContext)
 */

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Container, Form } from 'react-bootstrap'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import HeroVideo from '../../components/HeroVideo/HeroVideo'
import EclubWelcomeModal from '../../components/EclubWelcomeModal/EclubWelcomeModal'
import { useAuth } from '../../context/AuthContext'
import { setOrderType } from '../../utils/orderPreferences'
import { homeSectionTo } from '../../utils/homeLinks'
import './Home.css'

// Image URLs from Olive Garden CDN (for premium homepage visuals)
const OG_CDN = 'https://media.olivegarden.com/images/OG_Redesign_Assets'
const OG_MARKETING = 'https://media.olivegarden.com/en_us/images/marketing'

// Data arrays — each .map() in JSX renders one card/tile per item
const SPECIALS = [
  {
    desktopImg: `${OG_MARKETING}/calabrian-homepage-desktop.png`,
    mobileImg: `${OG_MARKETING}/calabrian-homepage-mobile.png`,
    cta: 'Learn More',
    href: '#specials',
    ctaAlign: 'center',
  },
  {
    desktopImg: `${OG_CDN}/Desktop/Desktop_Homepage_Specials_Catering_Image.png`,
    mobileImg: `${OG_CDN}/Mobile/Mobile_Homepage_Specials_Catering_Image.png`,
    cta: 'Order Now',
    href: '/catering',
    ctaAlign: 'left',
  },
  {
    desktopImg: `${OG_CDN}/Desktop/Desktop_Homepage_Specials_CYOP_Image.png`,
    mobileImg: `${OG_CDN}/Mobile/Mobile_Homepage_Specials_CYOP_Image.png`,
    cta: 'Learn More',
    href: '#create-thali',
    ctaAlign: 'left',
  },
  {
    desktopImg: `${OG_CDN}/Desktop/Desktop_Homepage_Specials_Take_Home_Entrees_Image.png`,
    mobileImg: `${OG_CDN}/Mobile/Mobile_Homepage_Specials_Take_Home_Entrees_Image.png`,
    cta: 'Order Now',
    href: '#take-home',
    ctaAlign: 'left',
  },
]

const CATEGORY_TILES = [
  {
    title: 'Appetizers',
    cta: 'Order Now',
    href: '#appetizers',
    desktopImg: `${OG_CDN}/Desktop/Desktop_Homepage_Menu_Highlights_Appetizers.png`,
    mobileImg: `${OG_CDN}/Mobile/Mobile_Homepage_Menu_Highlights_Appetizers.png`,
  },
  {
    title: 'Create Your Own Thali',
    cta: 'Order Now',
    href: '#create-thali',
    desktopImg: `${OG_CDN}/Desktop/Desktop_Homepage_Menu_Highlights_Create_Your_Own_Pasta.png`,
    mobileImg: `${OG_CDN}/Mobile/Mobile_Homepage_Menu_Highlights_Create_Your_Own_Pasta.png`,
  },
  {
    title: 'Catering',
    cta: 'Order Now',
    href: '/catering',
    desktopImg: `${OG_CDN}/Desktop/Desktop_Homepage_Menu_Highlights_Catering.png`,
    mobileImg: `${OG_CDN}/Mobile/Mobile_Homepage_Menu_Highlights_Catering.png`,
  },
  {
    title: 'Classic Entrées',
    cta: 'Order Now',
    href: '#entrees',
    desktopImg: `${OG_CDN}/Desktop/Desktop_Homepage_Menu_Highlights_Classic_Entrees.png`,
    mobileImg: `${OG_CDN}/Mobile/Mobile_Homepage_Menu_Highlights_Classic_Entrees.png`,
  },
]

const BOTTOM_CTA = [
  {
    titleLines: ['Join', 'Our Family'],
    cta: 'View Careers',
    href: '#careers',
    desktopImg: `${OG_CDN}/Desktop/Desktop_Homepage_Join_Our_Family_Card.png`,
    mobileImg: `${OG_CDN}/Mobile/Mobile_Homepage_Join_Our_Family_Card.png`,
  },
  {
    title: 'Catering',
    cta: 'Learn More',
    href: '/catering',
    desktopImg: `${OG_CDN}/Desktop/Desktop_Homepage_Catering_Card.png`,
    mobileImg: `${OG_CDN}/Mobile/Mobile_Homepage_Catering_Card.png`,
  },
  {
    titleLines: ['EClub Sign Up For', 'News & Offers'],
    cta: 'Sign Up',
    href: '#eclub',
    desktopImg: `${OG_CDN}/Desktop/Desktop_Homepage_EClub_Card.png`,
    mobileImg: `${OG_CDN}/Mobile/Mobile_Homepage_EClub_Card.png`,
  },
  {
    title: 'Gift Cards',
    cta: 'Learn More',
    href: '#gift-cards',
    desktopImg: `${OG_CDN}/Desktop/Homepage/Desktop_Homepage_Gift_Cards_Card.png`,
    mobileImg: `${OG_CDN}/Mobile/Homepage/Mobile_Homepage_Gift_Cards_Card.png`,
  },
]

/** Turn "#eclub" into "/#eclub"; leave "/catering" as-is. Used by Link `to={...}`. */
function toLink(href) {
  return href.startsWith('/') ? href : homeSectionTo(href)
}

function Home() {
  const navigate = useNavigate()
  const { registerEclub, eclubWelcome, dismissEclubWelcome } = useAuth()

  // eClub form fields — useState keeps typed values while user fills the form
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [zip, setZip] = useState('')
  const [eclubError, setEclubError] = useState('')
  const [eclubSubmitting, setEclubSubmitting] = useState(false)

  // Specials carousel — which slide is currently at the front (0 = first card)
  const [specialsIndex, setSpecialsIndex] = useState(0)

  /** How far the carousel can scroll (3 cards visible on desktop, 1 on mobile). */
  function getSpecialsMaxIndex() {
    const visibleCount = window.innerWidth < 768 ? 1 : 3
    return Math.max(0, SPECIALS.length - visibleCount)
  }

  /** Arrow click — move one slide left (-1) or right (+1). No useRef; uses scrollTo. */
  function scrollSpecials(direction) {
    const maxIndex = getSpecialsMaxIndex()
    const nextIndex = Math.max(0, Math.min(specialsIndex + direction, maxIndex))
    setSpecialsIndex(nextIndex)

    const slider = document.querySelector('.specials-slider')
    const slide = document.getElementById(`special-slide-${nextIndex}`)
    if (slider && slide) {
      slider.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' })
    }
  }

  /** eClub signup — calls registerEclub() from AuthContext; shows error or clears form on success. */
  function handleEclubSubmit(event) {
    event.preventDefault()
    setEclubSubmitting(true)
    setEclubError('')

    const result = registerEclub({ name, email, zip })
    setEclubSubmitting(false)

    if (!result.ok) {
      setEclubError(result.error)
      return
    }

    setName('')
    setEmail('')
    setZip('')
  }

  /** Hero / banner CTA — save pickup or delivery, then open Menu with ?order= in the URL. */
  function startOrder(type) {
    setOrderType(type)
    navigate(`/menu?order=${type}`)
  }

  return (
    <div className="home-page">
      {/* ── 1. Top navigation ── */}
      <Navbar />

      {/* ── 2. Hero: video background + headline (children inside HeroVideo) ── */}
      <HeroVideo>
        <h1 className="hero-headline">
          <span className="hero-run-1">Everything You</span>
          <span className="hero-run-2">Crave And More</span>
        </h1>
        <div className="hero-order-btns">
          <button type="button" className="og-cream-btn" onClick={() => startOrder('pickup')}>
            Order Pickup
          </button>
          <button type="button" className="og-cream-btn" onClick={() => startOrder('delivery')}>
            Order Delivery
          </button>
        </div>
      </HeroVideo>

      {/* ── 3. eClub email signup strip (id="eclub" for hash links like /#eclub) ── */}
      <section className="eclub-strip" id="eclub">
        <Container>
          <h2 className="eclub-strip-title">Join our eClub for news and offers!</h2>

          {/* Conditional render — only show red alert box when eclubError has text */}
          {eclubError && (
            <Alert variant="danger" className="eclub-alert">
              {eclubError}
            </Alert>
          )}

          <Form className="eclub-form" onSubmit={handleEclubSubmit}>
            <Form.Control
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              aria-label="Full name"
            />
            <Form.Control
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              aria-label="Email address"
            />
            <Form.Control
              type="text"
              placeholder="Zip Code"
              value={zip}
              onChange={(event) =>
                setZip(event.target.value.replace(/\D/g, '').slice(0, 5))
              }
              pattern="[0-9]{5}"
              maxLength={5}
              inputMode="numeric"
              required
              aria-label="Zip code"
            />
            <button
              type="submit"
              className="og-cream-btn og-cream-btn--submit"
              disabled={eclubSubmitting}
            >
              {eclubSubmitting ? 'Joining…' : 'Submit'}
            </button>
          </Form>
          <p className="eclub-disclaimer">
            By subscribing, I affirm I am 21 or older
          </p>
        </Container>
      </section>

      {/* Popup after successful eClub signup (controlled by AuthContext) */}
      <EclubWelcomeModal welcome={eclubWelcome} onClose={dismissEclubWelcome} />

      {/* ── 4. Promo banner (split image + text, tan background) ── */}
      <section className="pp-banner" aria-label="Weekend buffet promotion">
        <div className="pp-media">
          <img
            src={`${OG_MARKETING}/og-project-viva-hp-bg.png`}
            alt="Indus Valley weekend buffet promotion"
          />
        </div>
        <div className="pp-content">
          <h2 className="pp-headline">The Legendary Weekend Buffet is Back!</h2>
          <p className="pp-body">
            Spice lovers, get your plates ready! Our unlimited weekend buffet
            returns with tandoor specialties, aromatic curries, fresh naan, and
            decadent desserts. Gather your family and savor the flavors of the
            Indus Valley — every Friday through Sunday.
          </p>
          <Link className="og-cream-btn" to="/weekend-buffet">
            How To Get One
          </Link>
        </div>
      </section>

      {/* ── 5. Full-width delivery promo image ── */}
      <section className="delivery-banner">
        <button
          type="button"
          className="delivery-banner-link"
          onClick={() => startOrder('delivery')}
        >
          {/* <picture> serves different image on mobile vs desktop */}
          <picture>
            <source
              media="(max-width: 767px)"
              srcSet={`${OG_CDN}/Mobile/Mobile_Homepage_Delivery_Banner_Updated.png`}
            />
            <img
              src={`${OG_CDN}/Desktop/Desktop_Homepage_Delivery_Banner_Updated.png`}
              alt="Free delivery promotion"
              className="delivery-banner-img"
            />
          </picture>
        </button>
      </section>

      {/* ── 6. Specials & Offers (horizontal carousel with prev/next arrows) ── */}
      <section className="carousel-section specials-section">
        <Container>
          <h4 className="specials-heading">
            Enjoy Our
            <br />
            Specials &amp; Offers
          </h4>
          <div className="specials-slider-wrap">
            <button
              type="button"
              className={`specials-slider-arrow specials-slider-arrow--prev${
                specialsIndex === 0 ? ' is-disabled' : ''
              }`}
              aria-label="Previous special"
              disabled={specialsIndex === 0}
              onClick={() => scrollSpecials(-1)}
            >
              <span aria-hidden="true">&#8249;</span>
            </button>
            <div className="specials-slider-viewport">
              <div className="specials-slider">
                {SPECIALS.map((special, index) => (
                  <div
                    key={special.href}
                    id={`special-slide-${index}`}
                    className="specials-slide"
                  >
                    <div
                      className="special-card"
                      style={{
                        '--desktop-img': `url(${special.desktopImg})`,
                        '--mobile-img': `url(${special.mobileImg})`,
                      }}
                    >
                      <div
                        className={`special-card-content special-card-content--${special.ctaAlign}`}
                      >
                        <Link
                          className="og-cream-btn og-cream-btn--special"
                          to={toLink(special.href)}
                          aria-label={special.cta}
                        >
                          {special.cta}
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              type="button"
              className={`specials-slider-arrow specials-slider-arrow--next${
                specialsIndex >= getSpecialsMaxIndex() ? ' is-disabled' : ''
              }`}
              aria-label="Next special"
              disabled={specialsIndex >= getSpecialsMaxIndex()}
              onClick={() => scrollSpecials(1)}
            >
              <span aria-hidden="true">&#8250;</span>
            </button>
          </div>
          <div className="specials-view-all">
            <Link className="og-bordered-btn" to={toLink('#specials')}>
              View All Specials &amp; Offers
            </Link>
          </div>
        </Container>
      </section>

      {/* ── 7. Category tiles (Appetizers, Catering, etc.) ── */}
      <section className="category-tiles">
        {CATEGORY_TILES.map((tile) => (
          <Link key={tile.title} to={toLink(tile.href)} className="category-tile">
            <picture className="category-tile-picture">
              <source media="(max-width: 767px)" srcSet={tile.mobileImg} />
              <img src={tile.desktopImg} alt={tile.title} />
            </picture>
            <div className="category-tile-overlay">
              <h2>{tile.title}</h2>
              <span className="category-tile-cta">{tile.cta}</span>
            </div>
          </Link>
        ))}
      </section>

      {/* ── 8. Bottom CTA cards (Join Our Family, Gift Cards, etc.) ── */}
      <section className="quickaction-wrapper">
        <div className="quickaction-grid" role="list">
          {BOTTOM_CTA.map((item) => (
            <article
              key={item.title ?? item.titleLines.join(' ')}
              role="listitem"
              className="quickaction-card"
              style={{
                '--bg-desktop': `url(${item.desktopImg})`,
                '--bg-mobile': `url(${item.mobileImg})`,
              }}
            >
              <div className="quickaction-content">
                <div className="quickaction-content-inner">
                  <h2 className="quickaction-title">
                    {/* titleLines = multi-line heading; title = single line */}
                    {item.titleLines ? (
                      item.titleLines.map((line, index) => (
                        <span key={line}>
                          {line}
                          {index < item.titleLines.length - 1 && <br />}
                        </span>
                      ))
                    ) : (
                      item.title
                    )}
                  </h2>
                </div>
                <Link className="og-bordered-btn quickaction-card-btn" to={toLink(item.href)}>
                  {item.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── 9. Footer (separate component) ── */}
      <Footer />
    </div>
  )
}

export default Home
