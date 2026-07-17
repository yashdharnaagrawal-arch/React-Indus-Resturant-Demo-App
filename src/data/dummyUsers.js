/**
 * dummyUsers.js — Pre-built demo accounts for login testing
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * What it does:
 *   Holds two seed users (Rahul and Priya) with emails, passwords, coupons,
 *   and profile info. userRegistry.js merges these with eClub signups at runtime.
 *
 * Imported by:
 *   - utils/userRegistry.js → DUMMY_USERS (not imported directly by pages)
 *
 * Example:
 *   import { DUMMY_USERS, getSeedDemoLoginHints } from '../data/dummyUsers'
 *
 *   DUMMY_USERS[0].email          // 'guest@indusvalley.com'
 *   getSeedDemoLoginHints()       // safe list for UI (no extra logic)
 *
 * Key concept — static seed data:
 *   This array ships with the app. Never put real customer passwords here.
 *   In production, accounts live in a database, not in source code.
 *
 * Do NOT use real passwords or ship this pattern to production.
 */

export const DUMMY_USERS = [
  {
    email: 'guest@indusvalley.com',
    password: 'password123',
    name: 'Rahul Sharma',
    phone: '+1 (555) 234-5678',
    address: '128 Spice Lane, Austin, TX 78701',
    memberSince: 'January 2024',
    favoriteDish: 'Butter Chicken',
    coupons: [
      {
        code: 'SPICE15',
        label: '15% off your order',
        type: 'percent',
        value: 15,
        minOrder: 20,
      },
      {
        code: 'RAHUL5',
        label: '$5 off orders over $10',
        type: 'fixed',
        value: 5,
        minOrder: 10,
      },
      {
        code: 'WELCOME20',
        label: '20% off large orders',
        type: 'percent',
        value: 20,
        minOrder: 40,
      },
    ],
  },
  {
    email: 'priya@indusvalley.com',
    password: 'demo1234',
    name: 'Priya Mehta',
    phone: '+1 (555) 876-5432',
    address: '45 Curry Court, Dallas, TX 75201',
    memberSince: 'March 2023',
    favoriteDish: 'Chicken Biryani',
    coupons: [
      {
        code: 'FLAT10',
        label: '$10 off orders over $30',
        type: 'fixed',
        value: 10,
        minOrder: 30,
      },
      {
        code: 'PRIYA12',
        label: '12% off your order',
        type: 'percent',
        value: 12,
        minOrder: 25,
      },
      {
        code: 'BIRYANI8',
        label: '$8 off orders over $35',
        type: 'fixed',
        value: 8,
        minOrder: 35,
      },
    ],
  },
]

/** Shown on login page so testers know which accounts to use */
export function getSeedDemoLoginHints() {
  return DUMMY_USERS.map(({ email, password, name, coupons, memberSince }) => ({
    email,
    password,
    name,
    coupons: coupons ?? [],
    memberSince,
    isEclubMember: false,
  }))
}

/** Backward-compatible export (seed accounts). Prefer getDemoLoginHints() from userRegistry. */
export const DEMO_LOGIN_HINTS = getSeedDemoLoginHints()
