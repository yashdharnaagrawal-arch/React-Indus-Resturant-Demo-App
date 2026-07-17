/**
 * Checkout.jsx — Final order review, payment, and place-order (demo)
 *
 * BEGINNER GUIDE — how this page fits together:
 *
 * 1. URL route: "/checkout" (requires login + non-empty cart)
 * 2. What the user sees: order items, pickup/delivery, coupons, payment, ETA, Place Order
 * 3. Main imports:
 *    - useAuth()              → user, updateAddress — profile-linked delivery address
 *    - loadCart / clearStoredCart / getCartTotals → cartStorage (cart from Menu)
 *    - orderPreferences       → pickup vs delivery + franchise/address
 *    - coupons utils          → validate and apply user-specific discount codes
 *    - calculateOrderETA()    → demo pickup/delivery time window
 *    - saveLastOrder()        → writes order to localStorage for Profile page
 * 4. Simple user flow:
 *    Menu → add dishes → Login (if needed) → Checkout → apply coupon
 *    → choose payment → handlePlaceOrder() → cart cleared → Profile with success banner
 *
 * Demo flow:
 *   Menu → cart → Login → Checkout → coupon + payment → Place Order → Profile
 */

import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Badge, Container, Form } from 'react-bootstrap'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { useAuth } from '../../context/AuthContext'
import { FRANCHISES } from '../../data/franchises'
import {
  getUserCoupons,
  getCouponPreview,
  validateCouponForUser,
} from '../../utils/coupons'
import {
  loadCart,
  getCartTotals,
  clearStoredCart,
} from '../../utils/cartStorage'
import {
  loadOrderPreference,
  saveOrderPreference,
  setOrderAddress,
} from '../../utils/orderPreferences'
import { getNearestFranchise } from '../../utils/franchiseUtils'
import { calculateOrderETA } from '../../utils/eta'
import {
  PAYMENT_METHODS,
  saveLastOrder,
} from '../../utils/orderStorage'
import './Checkout.css'

function formatPrice(amount) {
  return `$${amount.toFixed(2)}`
}

function Checkout() {
  const navigate = useNavigate()
  const { user, isLoggedIn, updateAddress } = useAuth()
  const cartItems = useMemo(() => loadCart(), [])
  const orderPref = useMemo(() => loadOrderPreference(), [])

  const orderType = orderPref.type === 'pickup' ? 'pickup' : 'delivery'
  const pickupFranchise =
    FRANCHISES.find((f) => f.id === orderPref.franchiseId) ??
    getNearestFranchise(user?.address ?? '')

  const [addressInput, setAddressInput] = useState(
    orderPref.address || user?.address || '',
  )
  const [editingAddress, setEditingAddress] = useState(false)
  const [addressMessage, setAddressMessage] = useState('')
  const [addressError, setAddressError] = useState('')

  const [selectedCouponCode, setSelectedCouponCode] = useState('')
  const [appliedDiscount, setAppliedDiscount] = useState(0)
  const [appliedCouponCode, setAppliedCouponCode] = useState('')
  const [couponMessage, setCouponMessage] = useState('')
  const [couponError, setCouponError] = useState('')

  const [specialInstructions, setSpecialInstructions] = useState('')
  const [restaurantFeedback, setRestaurantFeedback] = useState('')
  const [rating, setRating] = useState(0)

  const [paymentMethod, setPaymentMethod] = useState('')
  const [cardName, setCardName] = useState('')
  const [cardLast4, setCardLast4] = useState('')
  const [upiId, setUpiId] = useState('')

  const [formError, setFormError] = useState('')
  const [placing, setPlacing] = useState(false)

  const totals = getCartTotals(cartItems, appliedDiscount)
  const userCoupons = getUserCoupons(user)
  const itemCount = cartItems.reduce((sum, item) => sum + item.qty, 0)
  const etaPreview = calculateOrderETA(
    orderType,
    itemCount,
    orderType === 'delivery' ? addressInput : pickupFranchise.address,
  )

  // Empty cart or missing login → redirect away (must match Menu.handleCheckout gate).
  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login?redirect=/checkout', { replace: true })
      return
    }
    if (cartItems.length === 0) {
      navigate('/menu', { replace: true })
    }
  }, [isLoggedIn, cartItems.length, navigate])

  if (!isLoggedIn || !user || cartItems.length === 0) {
    return null
  }

  /** Delivery only — updateAddress() in AuthContext + sync orderPreferences for checkout ETA. */
  const handleSaveAddress = () => {
    setAddressError('')
    setAddressMessage('')

    const result = updateAddress(addressInput)
    if (!result.ok) {
      setAddressError(result.error)
      return
    }

    setOrderAddress(result.address)
    saveOrderPreference({
      ...loadOrderPreference(),
      address: result.address,
    })
    setEditingAddress(false)
    setAddressMessage('Address saved to your profile.')
  }

  /** Validate selected coupon against user account + order subtotal; update discount state. */
  const handleApplyCoupon = () => {
    setCouponError('')
    setCouponMessage('')

    const result = validateCouponForUser(user, selectedCouponCode, totals.subtotal)
    if (!result.ok) {
      setAppliedDiscount(0)
      setAppliedCouponCode('')
      setCouponError(result.error)
      return
    }

    setAppliedDiscount(result.discount)
    setAppliedCouponCode(result.coupon.code)
    setCouponMessage(`${result.coupon.label} applied!`)
  }

  const handleRemoveCoupon = () => {
    setAppliedDiscount(0)
    setAppliedCouponCode('')
    setCouponMessage('')
    setCouponError('')
    setSelectedCouponCode('')
  }

  const handleSelectCoupon = (code) => {
    if (appliedCouponCode) return
    setSelectedCouponCode(code)
    setCouponError('')
    setCouponMessage('')
  }

  /** Main submit — validate address/payment, saveLastOrder(), clear cart, go to Profile. */
  const handlePlaceOrder = () => {
    setFormError('')

    if (orderType === 'delivery' && !addressInput.trim()) {
      setFormError('Please add a delivery address.')
      return
    }

    if (!paymentMethod) {
      setFormError('Please select a payment method.')
      return
    }

    if (paymentMethod === 'card') {
      if (!cardName.trim() || cardLast4.length !== 4) {
        setFormError('Enter cardholder name and last 4 digits of your card.')
        return
      }
    }

    if (paymentMethod === 'upi' && !upiId.trim()) {
      setFormError('Enter your UPI ID (e.g. name@upi).')
      return
    }

    if (orderType === 'delivery') {
      updateAddress(addressInput)
      setOrderAddress(addressInput.trim())
    }

    setPlacing(true)

    const paymentLabel =
      PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.label ?? paymentMethod

    const eta = calculateOrderETA(
      orderType,
      itemCount,
      orderType === 'delivery' ? addressInput : pickupFranchise.address,
    )

    saveLastOrder({
      id: `ORD-${Date.now()}`,
      placedAt: new Date().toLocaleString(),
      orderType,
      items: cartItems,
      subtotal: totals.subtotal,
      discount: totals.discount,
      couponCode: appliedCouponCode || null,
      tax: totals.tax,
      total: totals.total,
      specialInstructions: specialInstructions.trim() || null,
      restaurantFeedback: restaurantFeedback.trim() || null,
      rating: rating || null,
      paymentMethod: paymentLabel,
      deliveryAddress:
        orderType === 'delivery' ? addressInput.trim() : pickupFranchise.address,
      pickupLocation: orderType === 'pickup' ? pickupFranchise.name : null,
      franchiseId: orderType === 'pickup' ? pickupFranchise.id : null,
      estimatedTime: eta.windowLabel,
      estimatedAt: eta.estimatedAt,
      etaMinutesMin: eta.minutesMin,
      etaMinutesMax: eta.minutesMax,
    })

    clearStoredCart()
    navigate('/profile', {
      replace: true,
      state: { orderPlaced: true, orderType },
    })
  }

  return (
    <div className="checkout-page">
      <Navbar />

      <Container className="checkout-container">
        <div className="checkout-card">
          <p className="checkout-eyebrow">Almost there</p>
          <h1>Checkout</h1>

          <div className="checkout-order-type">
            <Badge bg={orderType === 'pickup' ? 'dark' : 'danger'}>
              {orderType === 'pickup' ? 'Pickup Order' : 'Delivery Order'}
            </Badge>
            <span className="checkout-eta-preview">
              Est. {orderType === 'pickup' ? 'ready' : 'arrival'}:{' '}
              <strong>{etaPreview.windowLabel}</strong>
            </span>
          </div>

          {/* Address / pickup location */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">
              {orderType === 'pickup' ? 'Pickup location' : 'Delivery address'}
            </h2>

            {orderType === 'pickup' ? (
              <div className="checkout-address-box">
                <p className="checkout-address-name">{pickupFranchise.name}</p>
                <p>{pickupFranchise.address}</p>
                <p>{pickupFranchise.phone} · {pickupFranchise.hours}</p>
                <Link to="/locations" className="checkout-change-link">
                  Change pickup location →
                </Link>
              </div>
            ) : (
              <>
                {!editingAddress ? (
                  <div className="checkout-address-box">
                    <p className="checkout-address-name">{user.name}</p>
                    <p>{addressInput || 'No address on file'}</p>
                    <button
                      type="button"
                      className="checkout-address-edit-btn"
                      onClick={() => setEditingAddress(true)}
                    >
                      {addressInput ? 'Modify address' : 'Add address'}
                    </button>
                  </div>
                ) : (
                  <div className="checkout-address-form">
                    <Form.Group className="mb-2">
                      <Form.Label>Delivery address</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="Street, city, state, zip"
                        value={addressInput}
                        onChange={(e) => setAddressInput(e.target.value)}
                      />
                    </Form.Group>
                    <div className="checkout-address-actions">
                      <button
                        type="button"
                        className="checkout-coupon-btn"
                        onClick={handleSaveAddress}
                      >
                        Save address
                      </button>
                      <button
                        type="button"
                        className="checkout-address-cancel"
                        onClick={() => {
                          setEditingAddress(false)
                          setAddressInput(user.address || orderPref.address || '')
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {addressMessage && (
                  <Alert variant="success" className="checkout-alert">
                    {addressMessage}
                  </Alert>
                )}
                {addressError && (
                  <Alert variant="danger" className="checkout-alert">
                    {addressError}
                  </Alert>
                )}
              </>
            )}
          </section>

          {/* Order items */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">Your order</h2>
            <ul className="checkout-list">
              {cartItems.map((item) => (
                <li key={item.id} className="checkout-line">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <span className="checkout-line-name">{item.name}</span>
                    <span className="checkout-line-meta">
                      {item.qty} × {formatPrice(item.price)}
                    </span>
                  </div>
                  <span className="checkout-line-total">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Coupon */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">Choose a coupon</h2>
            {userCoupons.length > 0 ? (
              <>
                <p className="checkout-coupon-hint">
                  Pick one coupon for this order. Only your account codes work.
                </p>

                <div className="checkout-coupon-grid">
                  {userCoupons.map((coupon) => {
                    const preview = getCouponPreview(coupon, totals.subtotal)
                    const isSelected = selectedCouponCode === coupon.code
                    const isApplied = appliedCouponCode === coupon.code

                    return (
                      <button
                        key={coupon.code}
                        type="button"
                        className={`checkout-coupon-option${
                          isSelected || isApplied ? ' is-selected' : ''
                        }${!preview.eligible ? ' is-disabled' : ''}${
                          isApplied ? ' is-applied' : ''
                        }`}
                        onClick={() => handleSelectCoupon(coupon.code)}
                        disabled={Boolean(appliedCouponCode) || !preview.eligible}
                      >
                        <span className="checkout-coupon-code">{coupon.code}</span>
                        <span className="checkout-coupon-label">{coupon.label}</span>
                        <span className="checkout-coupon-meta">
                          Min. ${coupon.minOrder.toFixed(0)}
                          {preview.eligible
                            ? ` · Save ${formatPrice(preview.discount)}`
                            : ` · ${preview.reason}`}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <div className="checkout-coupon-row">
                  {appliedCouponCode ? (
                    <button
                      type="button"
                      className="checkout-coupon-btn checkout-coupon-btn--remove"
                      onClick={handleRemoveCoupon}
                    >
                      Remove coupon
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="checkout-coupon-btn"
                      onClick={handleApplyCoupon}
                      disabled={!selectedCouponCode}
                    >
                      Apply selected coupon
                    </button>
                  )}
                </div>
              </>
            ) : (
              <p className="checkout-coupon-hint checkout-coupon-hint--muted">
                No coupons linked to your account.
              </p>
            )}

            {couponError && (
              <Alert variant="danger" className="checkout-alert">
                {couponError}
              </Alert>
            )}
            {couponMessage && (
              <Alert variant="success" className="checkout-alert">
                {couponMessage}
              </Alert>
            )}
          </section>

          {/* Special instructions & feedback */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">Order notes & feedback</h2>
            <Form.Group className="mb-3">
              <Form.Label>Modify your order (optional)</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="e.g. Extra spicy, no onions, mild butter chicken…"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Restaurant feedback (optional)</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                placeholder="How was your last visit? Any suggestions?"
                value={restaurantFeedback}
                onChange={(e) => setRestaurantFeedback(e.target.value)}
              />
            </Form.Group>

            <fieldset className="checkout-rating">
              <legend>Rate us (optional)</legend>
              <div className="checkout-rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={`checkout-star${rating >= star ? ' is-active' : ''}`}
                    onClick={() => setRating(star)}
                    aria-label={`${star} star${star === 1 ? '' : 's'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </fieldset>
          </section>

          {/* Payment gateway */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">Payment method</h2>
            <div className="checkout-payment-grid">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.id}
                  className={`checkout-payment-option${
                    paymentMethod === method.id ? ' is-selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={paymentMethod === method.id}
                    onChange={() => setPaymentMethod(method.id)}
                  />
                  <span className="checkout-payment-icon" aria-hidden="true">
                    {method.icon}
                  </span>
                  <span className="checkout-payment-label">{method.label}</span>
                  <span className="checkout-payment-desc">{method.description}</span>
                </label>
              ))}
            </div>

            {paymentMethod === 'card' && (
              <div className="checkout-payment-details">
                <Form.Group className="mb-2">
                  <Form.Label>Cardholder name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Name on card"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                  />
                </Form.Group>
                <Form.Group>
                  <Form.Label>Last 4 digits</Form.Label>
                  <Form.Control
                    type="text"
                    inputMode="numeric"
                    placeholder="1234"
                    maxLength={4}
                    value={cardLast4}
                    onChange={(e) =>
                      setCardLast4(e.target.value.replace(/\D/g, '').slice(0, 4))
                    }
                  />
                </Form.Group>
                <p className="checkout-payment-note">
                  Demo gateway only — no real payment is processed.
                </p>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="checkout-payment-details">
                <Form.Group>
                  <Form.Label>UPI ID</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="yourname@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                  />
                </Form.Group>
                <p className="checkout-payment-note">
                  Demo gateway only — no real payment is processed.
                </p>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <p className="checkout-payment-note">
                Pay with cash when your order is delivered.
              </p>
            )}
          </section>

          {/* Totals */}
          <div className="checkout-totals">
            <div>
              <span>Subtotal</span>
              <span>{formatPrice(totals.subtotal)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="checkout-totals-discount">
                <span>Coupon ({appliedCouponCode})</span>
                <span>−{formatPrice(totals.discount)}</span>
              </div>
            )}
            <div>
              <span>Tax (8%)</span>
              <span>{formatPrice(totals.tax)}</span>
            </div>
            <div className="checkout-totals-grand">
              <span>Total</span>
              <span>{formatPrice(totals.total)}</span>
            </div>
          </div>

          <div className="checkout-eta-box">
            <strong>
              {orderType === 'pickup' ? 'Estimated pickup time' : 'Estimated delivery'}
            </strong>
            <span>{etaPreview.windowLabel}</span>
            <small>Demo estimate based on order size and {orderType} type.</small>
          </div>

          {formError && (
            <Alert variant="danger" className="checkout-alert">
              {formError}
            </Alert>
          )}

          <button
            type="button"
            className="checkout-place-btn"
            onClick={handlePlaceOrder}
            disabled={placing}
          >
            {placing ? 'Placing order…' : 'Place Order & Pay'}
          </button>
          <Link to="/menu" className="checkout-back">
            ← Edit order
          </Link>
        </div>
      </Container>

      <Footer />
    </div>
  )
}

export default Checkout
