/**
 * coupons.js — Read and validate coupons tied to a logged-in user
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * What it does:
 *   Each demo user has their own coupon list. These pure functions look up
 *   codes, check minimum order amounts, and calculate discount dollars.
 *
 * Imported by:
 *   - pages/Profile/Profile.jsx  → getUserCoupons
 *   - pages/Checkout/Checkout.jsx → getUserCoupons, getCouponPreview, validateCouponForUser
 *
 * Example:
 *   import { getUserCoupons, validateCouponForUser } from '../utils/coupons'
 *
 *   const coupons = getUserCoupons(user)   // from useAuth()
 *   const result = validateCouponForUser(user, 'SPICE15', subtotal)
 *   // result.ok ? apply result.discount : show result.error
 *
 * Key concept — pure functions:
 *   No browser storage here. Given the same user + code + subtotal, the output
 *   is always the same — easy to test and reason about.
 */

export function getUserCoupons(user) {
  if (Array.isArray(user?.coupons) && user.coupons.length > 0) {
    return user.coupons
  }

  if (user?.coupon) {
    return [user.coupon]
  }

  return []
}

export function calculateDiscountAmount(subtotal, coupon) {
  if (!coupon || subtotal <= 0) return 0

  if (coupon.type === 'percent') {
    return Math.round(subtotal * (coupon.value / 100) * 100) / 100
  }

  if (coupon.type === 'fixed') {
    return Math.min(coupon.value, subtotal)
  }

  return 0
}

export function getCouponPreview(coupon, subtotal) {
  const eligible = subtotal >= coupon.minOrder
  const discount = eligible ? calculateDiscountAmount(subtotal, coupon) : 0

  return {
    eligible,
    discount,
    minOrder: coupon.minOrder,
    reason: eligible
      ? null
      : `Min. order $${coupon.minOrder.toFixed(2)} (you have $${subtotal.toFixed(2)})`,
  }
}

export function findCouponForUser(user, enteredCode) {
  const code = enteredCode.trim().toUpperCase()
  if (!code) return null

  return (
    getUserCoupons(user).find(
      (coupon) => coupon.code.toUpperCase() === code,
    ) ?? null
  )
}

export function validateCouponForUser(user, enteredCode, subtotal) {
  const code = enteredCode.trim().toUpperCase()

  if (!code) {
    return { ok: false, error: 'Select a coupon to apply.' }
  }

  const coupons = getUserCoupons(user)
  if (coupons.length === 0) {
    return { ok: false, error: 'No coupons are linked to your account.' }
  }

  const coupon = findCouponForUser(user, code)
  if (!coupon) {
    const available = coupons.map((c) => c.code).join(', ')
    return {
      ok: false,
      error: `Invalid coupon. Your available codes: ${available}.`,
    }
  }

  if (subtotal < coupon.minOrder) {
    return {
      ok: false,
      error: `Minimum order of $${coupon.minOrder.toFixed(2)} required for ${coupon.code}.`,
    }
  }

  const discount = calculateDiscountAmount(subtotal, coupon)

  return {
    ok: true,
    coupon,
    discount,
  }
}
