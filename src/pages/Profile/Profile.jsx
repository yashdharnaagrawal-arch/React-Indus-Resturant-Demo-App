/**
 * Profile.jsx — Account page (profile info, coupons, last order)
 *
 * BEGINNER GUIDE — how this page fits together:
 *
 * 1. URL route: "/profile" (protected — redirects to /login if not signed in)
 * 2. What the user sees: name, address, coupons, last order summary, logout button
 * 3. Main imports:
 *    - useAuth()        → user, isLoggedIn, logout — gate and display account data
 *    - getUserCoupons() → coupons linked to this user's email (coupons util)
 *    - loadLastOrder()  → most recent order saved at checkout (orderStorage util)
 *    - useLocation()    → location.state.orderPlaced shows success banner after checkout
 * 4. Simple user flow:
 *    Checkout → Place Order → navigate('/profile', { orderPlaced: true })
 *    → success banner + last order details → "Order Again" → /menu
 *
 * Demo flow:
 *   Login → Profile → view coupons → Checkout → back to Profile with new order
 */

import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Alert, Container } from 'react-bootstrap'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { useAuth } from '../../context/AuthContext'
import { getUserCoupons } from '../../utils/coupons'
import { loadLastOrder } from '../../utils/orderStorage'
import './Profile.css'

function formatPrice(amount) {
  return `$${amount?.toFixed(2) ?? '0.00'}`
}

function Profile() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, isLoggedIn, logout } = useAuth()
  const [lastOrder, setLastOrder] = useState(() => loadLastOrder())
  const [showPlacedBanner, setShowPlacedBanner] = useState(
    Boolean(location.state?.orderPlaced),
  )

  // Auth guard — same pattern as Checkout: no user → send to Login with return URL.
  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login?redirect=/profile', { replace: true })
      return
    }
    setLastOrder(loadLastOrder())
  }, [isLoggedIn, navigate])

  if (!user) {
    return null
  }

  const userCoupons = getUserCoupons(user)

  /** Log Out — clears AuthContext + sessionStorage, then returns to Login page. */
  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="profile-page">
      <Navbar />

      <Container className="profile-container">
        {showPlacedBanner && (
          <Alert
            variant="success"
            className="profile-success-banner"
            onClose={() => setShowPlacedBanner(false)}
            dismissible
          >
            Order placed successfully!
            {lastOrder?.estimatedTime && (
              <>
                {' '}
                {lastOrder.orderType === 'pickup' ? 'Pickup' : 'Delivery'} estimated:{' '}
                <strong>{lastOrder.estimatedTime}</strong>
              </>
            )}
          </Alert>
        )}

        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar" aria-hidden="true">
              {user.name.charAt(0)}
            </div>
            <div>
              <p className="profile-eyebrow">My Account</p>
              <h1>{user.name}</h1>
              <p className="profile-email">{user.email}</p>
            </div>
          </div>

          <dl className="profile-details">
            <div className="profile-detail-row">
              <dt>Phone</dt>
              <dd>{user.phone}</dd>
            </div>
            <div className="profile-detail-row">
              <dt>Delivery address</dt>
              <dd>{user.address}</dd>
            </div>
            <div className="profile-detail-row">
              <dt>Member since</dt>
              <dd>{user.memberSince}</dd>
            </div>
            <div className="profile-detail-row">
              <dt>Favorite dish</dt>
              <dd>{user.favoriteDish}</dd>
            </div>
            <div className="profile-detail-row">
              <dt>Your coupons</dt>
              <dd>
                {userCoupons.length > 0 ? (
                  <ul className="profile-coupon-list">
                    {userCoupons.map((coupon) => (
                      <li key={coupon.code}>
                        <strong>{coupon.code}</strong> — {coupon.label}
                      </li>
                    ))}
                  </ul>
                ) : (
                  'None'
                )}
              </dd>
            </div>
          </dl>

          {lastOrder && (
            <section className="profile-last-order">
              <h2>Last order</h2>
              <p className="profile-order-meta">
                {lastOrder.id} · {lastOrder.placedAt}
                {lastOrder.orderType && (
                  <> · {lastOrder.orderType === 'pickup' ? 'Pickup' : 'Delivery'}</>
                )}
              </p>

              {lastOrder.estimatedTime && (
                <div className="profile-eta-banner">
                  <span>
                    {lastOrder.orderType === 'pickup'
                      ? 'Estimated pickup'
                      : 'Estimated delivery'}
                  </span>
                  <strong>{lastOrder.estimatedTime}</strong>
                </div>
              )}

              {lastOrder.pickupLocation && (
                <p className="profile-order-note">
                  <strong>Pickup at:</strong> {lastOrder.pickupLocation}
                </p>
              )}
              {lastOrder.orderType === 'delivery' && lastOrder.deliveryAddress && (
                <p className="profile-order-note">
                  <strong>Deliver to:</strong> {lastOrder.deliveryAddress}
                </p>
              )}
              <ul className="profile-order-items">
                {lastOrder.items.map((item) => (
                  <li key={item.id}>
                    {item.name} × {item.qty}
                  </li>
                ))}
              </ul>
              {lastOrder.specialInstructions && (
                <p className="profile-order-note">
                  <strong>Modifications:</strong> {lastOrder.specialInstructions}
                </p>
              )}
              {lastOrder.restaurantFeedback && (
                <p className="profile-order-note">
                  <strong>Feedback:</strong> {lastOrder.restaurantFeedback}
                </p>
              )}
              {lastOrder.rating && (
                <p className="profile-order-note">
                  <strong>Rating:</strong>{' '}
                  {'★'.repeat(lastOrder.rating)}
                  {'☆'.repeat(5 - lastOrder.rating)}
                </p>
              )}
              <div className="profile-order-totals">
                <span>Total paid ({lastOrder.paymentMethod})</span>
                <span>{formatPrice(lastOrder.total)}</span>
              </div>
              {lastOrder.discount > 0 && (
                <p className="profile-order-saved">
                  Saved {formatPrice(lastOrder.discount)} with coupon{' '}
                  {lastOrder.couponCode}
                </p>
              )}
            </section>
          )}

          <div className="profile-actions">
            <Link to="/menu" className="profile-btn profile-btn--primary">
              Order Again
            </Link>
            <button
              type="button"
              className="profile-btn profile-btn--outline"
              onClick={handleLogout}
            >
              Log Out
            </button>
          </div>
        </div>
      </Container>

      <Footer />
    </div>
  )
}

export default Profile
