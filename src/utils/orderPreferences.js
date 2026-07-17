/**
 * orderPreferences.js — Pickup vs delivery choice and delivery address
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * What it does:
 *   Stores whether the user wants pickup or delivery, their address, and
 *   which franchise they picked — shared across Navbar, Menu, and Checkout.
 *
 * Imported by:
 *   - pages/Home/Home.jsx         → setOrderType
 *   - components/Navbar/Navbar.jsx → setOrderType
 *   - pages/Menu/Menu.jsx         → loadOrderPreference, saveOrderPreference
 *   - pages/Checkout/Checkout.jsx → loadOrderPreference, saveOrderPreference, setOrderAddress
 *   - pages/Locations/Locations.jsx → setPickupFranchise
 *
 * Example:
 *   import { setOrderType, loadOrderPreference } from '../utils/orderPreferences'
 *
 *   setOrderType('delivery')              // user tapped "Order Delivery"
 *   const pref = loadOrderPreference()    // { type, franchiseId, address }
 *
 * Key concept — sessionStorage + defaults:
 *   loadOrderPreference() always returns a full object by merging saved data
 *   with DEFAULT_PREF, so pages never have to check for missing fields.
 */

const PREF_KEY = 'iv-order-pref'

const DEFAULT_PREF = {
  type: 'delivery',
  franchiseId: null,
  address: '',
}

export function loadOrderPreference() {
  try {
    const raw = sessionStorage.getItem(PREF_KEY)
    return raw ? { ...DEFAULT_PREF, ...JSON.parse(raw) } : { ...DEFAULT_PREF }
  } catch {
    return { ...DEFAULT_PREF }
  }
}

export function saveOrderPreference(pref) {
  sessionStorage.setItem(PREF_KEY, JSON.stringify({ ...DEFAULT_PREF, ...pref }))
}

export function setOrderType(type) {
  const current = loadOrderPreference()
  saveOrderPreference({ ...current, type })
}

export function setOrderAddress(address) {
  const current = loadOrderPreference()
  saveOrderPreference({ ...current, address })
}

export function setPickupFranchise(franchiseId) {
  const current = loadOrderPreference()
  saveOrderPreference({ ...current, type: 'pickup', franchiseId })
}
