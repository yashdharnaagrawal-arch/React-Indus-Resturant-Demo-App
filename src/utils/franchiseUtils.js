/**
 * franchiseUtils.js — Find nearby restaurants and build map URLs
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * What it does:
 *   Sorts franchise locations from franchises.js by zip-code distance to the
 *   user's address. Also builds Google Maps embed and directions links.
 *
 * Imported by:
 *   - pages/Checkout/Checkout.jsx  → getNearestFranchise
 *   - pages/Locations/Locations.jsx → findNearbyFranchises, googleMapsEmbedUrl, googleMapsDirectionsUrl
 *
 * Example:
 *   import { getNearestFranchise, findNearbyFranchises } from '../utils/franchiseUtils'
 *
 *   const nearest = getNearestFranchise('128 Spice Lane, Austin, TX 78701')
 *   const top3 = findNearbyFranchises(address, 3)
 *   const mapUrl = googleMapsEmbedUrl(nearest.address)
 *
 * Key concept — data transformation:
 *   FRANCHISES is static data; these functions copy, score, sort, and slice
 *   it without changing the original array (see [...FRANCHISES] spread).
 */

import { FRANCHISES } from '../data/franchises'

/** Pull a 5-digit US zip from a free-text address string. */
function extractZip(address) {
  const match = address.match(/\b(\d{5})\b/)
  return match ? match[1] : null
}

function zipDistance(zipA, zipB) {
  if (!zipA || !zipB) return 99999
  return Math.abs(parseInt(zipA, 10) - parseInt(zipB, 10))
}

export function findNearbyFranchises(address, limit = 3) {
  const zip = extractZip(address)

  return [...FRANCHISES]
    .map((franchise) => ({
      ...franchise,
      distanceScore: zipDistance(zip, franchise.zip),
    }))
    .sort((a, b) => a.distanceScore - b.distanceScore)
    .slice(0, limit)
}

export function getNearestFranchise(address) {
  return findNearbyFranchises(address, 1)[0] ?? FRANCHISES[0]
}

export function googleMapsEmbedUrl(query) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`
}

export function googleMapsDirectionsUrl(from, to) {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(from)}&destination=${encodeURIComponent(to)}`
}
