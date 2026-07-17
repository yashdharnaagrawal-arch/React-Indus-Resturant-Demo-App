/**
 * franchises.js — Restaurant locations for pickup and maps
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * What it does:
 *   Lists every Indus Valley franchise with address, zip, phone, hours, and
 *   map coordinates. Used for location search and checkout pickup assignment.
 *
 * Imported by:
 *   - pages/Checkout/Checkout.jsx → FRANCHISES
 *   - utils/franchiseUtils.js     → FRANCHISES (sorted by distance in that file)
 *
 * Example:
 *   import { FRANCHISES } from '../data/franchises'
 *
 *   const austin = FRANCHISES.find((f) => f.id === 'austin-downtown')
 *   FRANCHISES.map((f) => f.name)   // all location names
 *
 * Key concept — static data as single source of truth:
 *   Add a new restaurant here once — franchiseUtils and Checkout both read
 *   from this array, so locations stay in sync across the app.
 */

export const FRANCHISES = [
  {
    id: 'austin-downtown',
    name: 'Indus Valley — Austin Downtown',
    address: '128 Spice Lane, Austin, TX 78701',
    zip: '78701',
    lat: 30.2672,
    lng: -97.7431,
    phone: '+1 (512) 555-0101',
    hours: '11:00 AM – 10:00 PM',
  },
  {
    id: 'austin-south',
    name: 'Indus Valley — Austin South',
    address: '420 Curry Road, Austin, TX 78745',
    zip: '78745',
    lat: 30.2084,
    lng: -97.7951,
    phone: '+1 (512) 555-0102',
    hours: '11:00 AM – 11:00 PM',
  },
  {
    id: 'dallas-uptown',
    name: 'Indus Valley — Dallas Uptown',
    address: '45 Curry Court, Dallas, TX 75201',
    zip: '75201',
    lat: 32.8024,
    lng: -96.8001,
    phone: '+1 (214) 555-0201',
    hours: '11:00 AM – 10:30 PM',
  },
  {
    id: 'dallas-plano',
    name: 'Indus Valley — Plano',
    address: '900 Masala Blvd, Plano, TX 75024',
    zip: '75024',
    lat: 33.0198,
    lng: -96.6989,
    phone: '+1 (972) 555-0202',
    hours: '10:30 AM – 10:00 PM',
  },
  {
    id: 'houston-midtown',
    name: 'Indus Valley — Houston Midtown',
    address: '77 Biryani Street, Houston, TX 77006',
    zip: '77006',
    lat: 29.7417,
    lng: -95.3714,
    phone: '+1 (713) 555-0301',
    hours: '11:00 AM – 10:00 PM',
  },
]
