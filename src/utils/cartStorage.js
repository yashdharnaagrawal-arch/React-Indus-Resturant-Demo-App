/**
 * cartStorage.js — Save and load the shopping cart in the browser
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * What it does:
 *   Keeps cart items (dish + quantity) in sessionStorage so the cart survives
 *   page refreshes and login redirects. Also calculates subtotal, tax, and total.
 *
 * Imported by:
 *   - pages/Menu/Menu.jsx      → loadCart, saveCart
 *   - pages/Checkout/Checkout.jsx → loadCart, getCartTotals, clearStoredCart
 *
 * Example:
 *   import { loadCart, saveCart, getCartTotals } from '../utils/cartStorage'
 *
 *   const items = loadCart()                    // read cart from browser
 *   saveCart([...items, { id: 'samosa', price: 6.99, qty: 1 }])
 *   const { subtotal, tax, total } = getCartTotals(items, discount)
 *
 * Key concept — sessionStorage:
 *   A browser "drawer" that survives refresh but clears when the tab closes.
 *   We store JSON text under the key 'iv-cart' (see CART_KEY below).
 */

// Label for the browser drawer where cart JSON is stored.
const CART_KEY = 'iv-cart'

/** Read cart array from sessionStorage; returns [] if missing or invalid. */
export function loadCart() {
  try {
    const raw = sessionStorage.getItem(CART_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveCart(items) {
  sessionStorage.setItem(CART_KEY, JSON.stringify(items))
}

export function clearStoredCart() {
  sessionStorage.removeItem(CART_KEY)
}

/** Sum line items and apply 8% tax after discount (used at checkout). */
export function getCartTotals(items, discount = 0) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const safeDiscount = Math.min(Math.max(discount, 0), subtotal)
  const discountedSubtotal = subtotal - safeDiscount
  const tax = discountedSubtotal * 0.08
  return {
    subtotal,
    discount: safeDiscount,
    discountedSubtotal,
    tax,
    total: discountedSubtotal + tax,
  }
}
