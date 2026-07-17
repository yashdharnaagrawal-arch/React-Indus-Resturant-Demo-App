/**
 * Locations.jsx — Find nearby franchises + map (pickup location picker)
 *
 * BEGINNER GUIDE — how this page fits together:
 *
 * 1. URL route: "/locations"
 * 2. What the user sees: address search, nearest franchise cards, Google Maps embed
 * 3. Main imports:
 *    - useAuth()              → pre-fills search with user.address if logged in
 *    - findNearbyFranchises() → ranks franchises by distance (franchiseUtils)
 *    - setPickupFranchise()   → saves chosen location for pickup orders (orderPreferences)
 *    - googleMaps*Url()       → builds embed + directions links (no API key in demo)
 * 4. Simple user flow:
 *    User enters address → handleSearch() → picks franchise → "Order Pickup Here"
 *    → setPickupFranchise(id) → /menu?order=pickup with that location stored
 *
 * Demo flow:
 *   Locations → search zip → select nearest → Order Pickup Here → Menu → Checkout
 */

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Badge, Button, Col, Container, Form, Row } from 'react-bootstrap'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { useAuth } from '../../context/AuthContext'
import {
  findNearbyFranchises,
  googleMapsDirectionsUrl,
  googleMapsEmbedUrl,
} from '../../utils/franchiseUtils'
import { setPickupFranchise } from '../../utils/orderPreferences'
import './Locations.css'

function Locations() {
  const { user } = useAuth()
  const [address, setAddress] = useState(user?.address ?? '')
  const [searchedAddress, setSearchedAddress] = useState('')
  const [nearby, setNearby] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (user?.address && !address) {
      setAddress(user.address)
    }
  }, [user, address])

  /** Address form submit — findNearbyFranchises() returns sorted list; auto-select closest. */
  const handleSearch = (e) => {
    e.preventDefault()
    const trimmed = address.trim()
    if (!trimmed) {
      setError('Please enter your address or zip code.')
      return
    }

    setError('')
    const results = findNearbyFranchises(trimmed)
    setNearby(results)
    setSearchedAddress(trimmed)
    setSelectedId(results[0]?.id ?? null)
  }

  const selectedFranchise = nearby.find((f) => f.id === selectedId) ?? nearby[0]
  const mapQuery = selectedFranchise
    ? selectedFranchise.address
    : searchedAddress || 'Indus Valley Restaurant Texas'

  /** "Order Pickup Here" — persist franchise choice before navigating to Menu. */
  const handleOrderPickup = (franchiseId) => {
    setPickupFranchise(franchiseId)
  }

  return (
    <div className="locations-page">
      <Navbar />

      <section className="locations-hero">
        <Container>
          <p className="locations-eyebrow anim-fade-up">Find Us Nearby</p>
          <h1 className="locations-title anim-fade-up anim-delay-1">
            Indus Valley Locations
          </h1>
          <p className="locations-subtitle anim-fade-up anim-delay-2">
            Enter your address to find the closest franchise for pickup.
          </p>
        </Container>
      </section>

      <Container className="locations-main">
        <Row className="g-4">
          <Col lg={5}>
            <div className="locations-search-card anim-fade-up anim-delay-3">
              <h2>Your address</h2>
              <Form onSubmit={handleSearch}>
                <Form.Group className="mb-3">
                  <Form.Label>Street address or zip code</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g. 128 Spice Lane, Austin, TX 78701"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </Form.Group>
                <Button type="submit" className="locations-search-btn">
                  Find Nearby Restaurants
                </Button>
              </Form>

              {error && (
                <Alert variant="danger" className="mt-3 mb-0">
                  {error}
                </Alert>
              )}

              {nearby.length > 0 && (
                <div className="locations-results">
                  <h3>Nearest franchises</h3>
                  <ul className="locations-list">
                    {nearby.map((franchise, index) => (
                      <li key={franchise.id}>
                        <button
                          type="button"
                          className={`locations-card${
                            selectedId === franchise.id ? ' is-selected' : ''
                          }`}
                          onClick={() => setSelectedId(franchise.id)}
                        >
                          <div className="locations-card-top">
                            <strong>{franchise.name}</strong>
                            {index === 0 && (
                              <Badge bg="danger" className="locations-nearest-badge">
                                Nearest
                              </Badge>
                            )}
                          </div>
                          <span>{franchise.address}</span>
                          <span>{franchise.phone} · {franchise.hours}</span>
                        </button>
                      </li>
                    ))}
                  </ul>

                  {selectedFranchise && (
                    <div className="locations-actions">
                      <Button
                        as={Link}
                        to="/menu?order=pickup"
                        className="locations-pickup-btn"
                        onClick={() => handleOrderPickup(selectedFranchise.id)}
                      >
                        Order Pickup Here
                      </Button>
                      <a
                        href={googleMapsDirectionsUrl(
                          searchedAddress,
                          selectedFranchise.address,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="locations-directions-link"
                      >
                        Get Directions →
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Col>

          <Col lg={7}>
            <div className="locations-map-wrap anim-fade-up anim-delay-4">
              <iframe
                title="Indus Valley locations map"
                className="locations-map"
                src={googleMapsEmbedUrl(mapQuery)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <p className="locations-map-note">
                Google Maps — search powered by your address or selected franchise.
              </p>
            </div>
          </Col>
        </Row>
      </Container>

      <Footer />
    </div>
  )
}

export default Locations
