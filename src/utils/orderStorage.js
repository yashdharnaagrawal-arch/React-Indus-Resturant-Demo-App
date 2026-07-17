/**
 * orderStorage.js — Remember the user's most recent order
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * What it does:
 *   Saves the last completed order to sessionStorage so Profile can show
 *   order details and ETA. Also exports PAYMENT_METHODS for the checkout form.
 *
 * Imported by:
 *   - pages/Checkout/Checkout.jsx → saveLastOrder, PAYMENT_METHODS
 *   - pages/Profile/Profile.jsx  → loadLastOrder
 *
 * Example:
 *   import { saveLastOrder, loadLastOrder, PAYMENT_METHODS } from '../utils/orderStorage'
 *
 *   saveLastOrder({ id: '123', items: [...], total: 42.5, eta: {...} })
 *   const last = loadLastOrder()   // null if no order yet
 *   PAYMENT_METHODS.map((m) => m.label)   // ['Credit / Debit Card', ...]
 *
 * Key concept — sessionStorage:
 *   Same browser drawer as cartStorage, but a different key ('iv-last-order').
 *   One order object replaces the previous one each time checkout succeeds.
 */

const ORDER_KEY = 'iv-last-order'

export function saveLastOrder(order) {
  sessionStorage.setItem(ORDER_KEY, JSON.stringify(order))
}

export function loadLastOrder() {
  try {
    const raw = sessionStorage.getItem(ORDER_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const PAYMENT_METHODS = [
  {
    id: 'card',
    label: 'Credit / Debit Card',
    description: 'Visa, Mastercard, Amex',
    icon: '💳',
  },
  {
    id: 'upi',
    label: 'UPI / GPay',
    description: 'Google Pay, PhonePe, Paytm',
    icon: '📱',
  },
  {
    id: 'cod',
    label: 'Cash on Delivery',
    description: 'Pay when your order arrives',
    icon: '💵',
  },
]
