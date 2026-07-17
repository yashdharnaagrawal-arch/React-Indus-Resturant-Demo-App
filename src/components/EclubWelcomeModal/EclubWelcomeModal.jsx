/**
 * EclubWelcomeModal.jsx — Popup shown after someone joins eClub on Home
 *
 * BEGINNER GUIDE:
 *   Home.jsx renders: <EclubWelcomeModal welcome={eclubWelcome} onClose={dismissEclubWelcome} />
 *
 *   welcome = data to show (name, email, coupon, password). null = modal hidden.
 *   onClose = function that hides the modal (called when user clicks X or backdrop).
 */

import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './EclubWelcomeModal.css'

function EclubWelcomeModal({ welcome, onClose }) {
  // When modal opens: lock page scroll. When it closes: restore scroll + remove Escape listener.
  useEffect(() => {
    if (!welcome) return

    function handleEscapeKey(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscapeKey)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscapeKey)
    }
  }, [welcome, onClose])

  // Nothing to show? Return nothing (React allows return null).
  if (!welcome) {
    return null
  }

  // Read welcome fields once — keeps the JSX below easy to read.
  const memberName = welcome.name
  const memberEmail = welcome.email
  const memberSince = welcome.memberSince
  const demoPassword = welcome.password
  const couponCode = welcome.coupon.code
  const couponLabel = welcome.coupon.label

  // Click dark background → close modal.
  function handleOverlayClick() {
    onClose()
  }

  // Click inside white card → do NOT close (stop event from reaching overlay).
  function handleModalClick(event) {
    event.stopPropagation()
  }

  // Close modal when user picks a link (Order Now / View Profile).
  function handleLinkClick() {
    onClose()
  }

  return (
    <div className="eclub-modal-overlay" onClick={handleOverlayClick}>
      <div className="eclub-modal" onClick={handleModalClick}>

        {/* Close button (top right) */}
        <button type="button" className="eclub-modal-close" onClick={onClose}>
          ×
        </button>

        {/* Decorative stars — CSS positions them around the card */}
        <div className="eclub-modal-confetti">
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
        </div>

        {/* Header */}
        <div className="eclub-modal-badge">eClub Member</div>
        <h2 className="eclub-modal-title">Welcome, {memberName}!</h2>
        <p className="eclub-modal-subtitle">
          You are officially part of the Indus Valley family.
        </p>

        {/* Member info */}
        <div className="eclub-modal-details">
          <div className="eclub-modal-detail">
            <span className="eclub-modal-detail-label">Member since</span>
            <span className="eclub-modal-detail-value">{memberSince}</span>
          </div>
          <div className="eclub-modal-detail">
            <span className="eclub-modal-detail-label">Email</span>
            <span className="eclub-modal-detail-value">{memberEmail}</span>
          </div>
        </div>

        {/* Welcome coupon */}
        <div className="eclub-modal-coupon">
          <p className="eclub-modal-coupon-eyebrow">Your welcome offer</p>
          <p className="eclub-modal-coupon-code">{couponCode}</p>
          <p className="eclub-modal-coupon-label">{couponLabel}</p>
        </div>

        {/* Auto-generated password (demo only) */}
        <div className="eclub-modal-password">
          <span className="eclub-modal-password-label">Demo login password</span>
          <code>{demoPassword}</code>
          <span className="eclub-modal-password-hint">
            Save this to sign in later — demo only, no real backend.
          </span>
        </div>

        {/* Action buttons */}
        <div className="eclub-modal-actions">
          <Link to="/menu" className="eclub-modal-btn eclub-modal-btn--primary" onClick={handleLinkClick}>
            Order Now
          </Link>
          <Link to="/profile" className="eclub-modal-btn eclub-modal-btn--outline" onClick={handleLinkClick}>
            View Profile
          </Link>
        </div>

        <p className="eclub-modal-footnote">
          This message stays until you close it or refresh the page.
        </p>

      </div>
    </div>
  )
}

export default EclubWelcomeModal
