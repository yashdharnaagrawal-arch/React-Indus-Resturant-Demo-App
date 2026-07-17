/**
 * eta.js — Estimate when an order will be ready (demo math)
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * What it does:
 *   Returns a friendly time window (e.g. "6:45 PM – 7:05 PM") based on
 *   pickup vs delivery, how many items are in the cart, and address length.
 *
 * Imported by:
 *   - pages/Checkout/Checkout.jsx → calculateOrderETA
 *
 * Example:
 *   import { calculateOrderETA } from '../utils/eta'
 *
 *   const eta = calculateOrderETA('delivery', cartItems.length, address)
 *   // eta.windowLabel → "6:45 PM – 7:05 PM"
 *   // eta.minutesMin, eta.minutesMax → range in minutes
 *
 * Key concept — pure functions:
 *   Uses new Date() for "now" but does not save anything. Checkout displays
 *   the result and orderStorage saves it with the placed order.
 */

export function calculateOrderETA(orderType, itemCount = 1, address = '') {
  const itemFactor = Math.max(0, itemCount - 1) * 3
  const addressFactor =
    orderType === 'delivery' ? (address.trim().length > 40 ? 12 : 6) : 0

  const baseMinutes = orderType === 'pickup' ? 22 : 38
  const totalMinutes = baseMinutes + itemFactor + addressFactor
  const buffer = 8

  const now = new Date()
  const etaStart = new Date(now.getTime() + (totalMinutes - 4) * 60_000)
  const etaEnd = new Date(now.getTime() + (totalMinutes + buffer) * 60_000)

  const formatTime = (date) =>
    date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

  return {
    orderType,
    minutesMin: totalMinutes - 4,
    minutesMax: totalMinutes + buffer,
    estimatedAt: formatTime(etaEnd),
    windowLabel: `${formatTime(etaStart)} – ${formatTime(etaEnd)}`,
    readyBy: formatTime(etaEnd),
  }
}
