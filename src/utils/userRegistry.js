/**
 * userRegistry.js — Demo login, eClub signup, and account lookup
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * What it does:
 *   Combines seed accounts from dummyUsers.js with eClub members saved in
 *   localStorage. AuthContext calls these functions instead of a real API.
 *
 * Imported by:
 *   - context/AuthContext.jsx → findUserAccount, registerEclubMember, updateEclubUserAddress
 *   - pages/Login/Login.jsx   → getDemoLoginHints
 *
 * Example:
 *   import { findUserAccount, registerEclubMember } from '../utils/userRegistry'
 *
 *   const account = findUserAccount('guest@indusvalley.com', 'password123')
 *   const result = registerEclubMember({ name: 'Alex', email: 'alex@test.com', zip: '78701' })
 *   // result.ok ? result.member : result.error
 *
 * Key concept — localStorage vs sessionStorage:
 *   eClub signups use localStorage so new members persist even after closing
 *   the browser. Login session itself still lives in sessionStorage (AuthContext).
 *
 * For production, replace this file with calls to a real backend API.
 */

import { DUMMY_USERS } from '../data/dummyUsers'

const ECLUB_USERS_KEY = 'iv-eclub-users'

/** Welcome coupon automatically attached to new eClub signups. */
export const NEW_MEMBER_COUPON = {
  code: 'ECLUB10',
  label: '10% off — New eClub welcome offer',
  type: 'percent',
  value: 10,
  minOrder: 15,
}

/**Check the parsed is array or not otherwise return empty array */
function readEclubUsers() {
  try {
    const raw = localStorage.getItem(ECLUB_USERS_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeEclubUsers(users) {
  localStorage.setItem(ECLUB_USERS_KEY, JSON.stringify(users))
}

export function formatMemberSince(date = new Date()) {
  return date.toLocaleString('en-US', { month: 'long', year: 'numeric' })
}

/**
 * getAllUsers() — Returns every account the app can log in with.
 *
 * BEGINNER GUIDE — two sources merged into one list:
 *
 * 1. DUMMY_USERS     — hard-coded demo accounts from data/dummyUsers.js (Rahul, Priya)
 * 2. readEclubUsers() — people who signed up via the Home eClub form (saved in localStorage)
 *
 * Why merge?
 *   login() and registerEclub() both need one place to look up / check emails.
 *
 * Line-by-line syntax:
 *
 *   const seedEmails = new Set(DUMMY_USERS.map((u) => u.email.toLowerCase()))
 *   • .map((u) => ...)  — turn each user object into just their email string
 *   • .toLowerCase()     — ignore capitals so Guest@... matches guest@...
 *   • new Set([...])     — unique collection; .has(email) is faster than scanning an array
 *
 *   const eclubUsers = readEclubUsers().filter((user) => !seedEmails.has(...))
 *   • .filter(...)       — keep only eClub users whose email is NOT already a seed account
 *   • !seedEmails.has()  — skip duplicates (seed accounts always win)
 *
 *   return [...DUMMY_USERS, ...eclubUsers]
 *   • [...arr]           — spread: copy items from each array into one new array
 *   • seed users first, then eClub-only signups
 *
 * Example return value:
 *   [ { email: 'guest@indusvalley.com', name: 'Rahul Sharma', ... },
 *     { email: 'priya@indusvalley.com', name: 'Priya Mehta', ... },
 *     { email: 'alex@example.com', name: 'Alex', isEclubMember: true, ... } ]
 */
export function getAllUsers() {
  const seedEmails = new Set(DUMMY_USERS.map((u) => u.email.toLowerCase()))
  const eclubUsers = readEclubUsers().filter(
    (user) => !seedEmails.has(user.email.toLowerCase()),
  )
  return [...DUMMY_USERS, ...eclubUsers]
}

export function getDemoLoginHints() {
  return getAllUsers().map(
    ({ email, password, name, coupons, memberSince, isEclubMember }) => ({
      email,
      password,
      name,
      coupons: coupons ?? [],
      memberSince,
      isEclubMember: Boolean(isEclubMember),
    }),
  )
}

function generatePassword() {
  const suffix = Math.random().toString(36).slice(2, 8)
  return `eclub${suffix}`
}

export function registerEclubMember({ name, email, zip }) {
  const trimmedName = name.trim()
  const normalizedEmail = email.trim().toLowerCase()
  const trimmedZip = zip.trim()

  if (!trimmedName) {
    return { ok: false, error: 'Please enter your name.' }
  }

  if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return { ok: false, error: 'Please enter a valid email address.' }
  }

  if (!/^\d{5}$/.test(trimmedZip)) {
    return { ok: false, error: 'Please enter a valid 5-digit zip code.' }
  }

  //array.some((item) => condition) .some() return true or false only
  if (getAllUsers().some((user) => user.email.toLowerCase() === normalizedEmail)) {
    return {
      ok: false,
      error: 'This email is already registered. Sign in to access your offers.',
    }
  }

  const joinedAt = new Date()
  const password = generatePassword()

  /**When the key name and variable name match, you can write just password. like given below */
  const member = {
    email: normalizedEmail,
    password,
    name: trimmedName,
    phone: 'Not provided',
    address: `ZIP ${trimmedZip}`,
    zip: trimmedZip,
    memberSince: formatMemberSince(joinedAt),
    joinedAt: joinedAt.toISOString(),
    favoriteDish: 'Not set yet',
    isEclubMember: true,
    coupons: [{ ...NEW_MEMBER_COUPON }],
  }

  const eclubUsers = readEclubUsers()
  eclubUsers.push(member)
  writeEclubUsers(eclubUsers)

  return { ok: true, member, password }
}

export function findUserAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase()
  return (
    getAllUsers().find(
      (account) =>
        account.email.toLowerCase() === normalizedEmail &&
        account.password === password,
    ) ?? null
  )
}

export function updateEclubUserAddress(email, newAddress) {
  const normalizedEmail = email.trim().toLowerCase()
  const trimmedAddress = newAddress.trim()
  if (!trimmedAddress) return false

  const eclubUsers = readEclubUsers()
  const index = eclubUsers.findIndex(
    (user) => user.email.toLowerCase() === normalizedEmail,
  )

  if (index === -1) return false

  eclubUsers[index] = { ...eclubUsers[index], address: trimmedAddress }
  writeEclubUsers(eclubUsers)
  return true
}
