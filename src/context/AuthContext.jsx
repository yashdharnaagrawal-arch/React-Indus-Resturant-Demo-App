/**
 * AuthContext.jsx — Shared login state for the whole app (React Context)
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * 1. createContext()  → creates an empty "shared box" for auth data
 * 2. AuthProvider     → wraps the app (see main.jsx) and puts data INTO the box
 * 3. useAuth()        → any page/component calls this to READ from the box
 *
 * We also use sessionStorage (built into the browser, not imported) so the
 * user stays logged in after a page refresh — but only until the tab closes.
 *
 * Demo flow:
 *   Login page → login() → checks userRegistry → saves user → Navbar shows name
 *   Profile    → logout() → clears user → Navbar shows "Login"
 *
 * For production, replace userRegistry + sessionStorage with a real backend API.
 */

import { createContext, useContext, useMemo, useState } from 'react'
import { findUserAccount, registerEclubMember, updateEclubUserAddress } from '../utils/userRegistry'

// Step 1: Create the "shared box". null = no value yet (Provider will supply it).
const AuthContext = createContext(null)

// Key used inside the browser's sessionStorage (like a label on a drawer).
const STORAGE_KEY = 'iv-user'

/**
 * Read saved user from sessionStorage when the app first loads.
 * sessionStorage is a browser global (window.sessionStorage) — no import needed.
 * Data survives refresh, but disappears when the user closes the tab.
 */
function readStoredUser() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

/** Remove password before storing/showing user info in React state or sessionStorage. */
function toProfile(account) {
  const { password: _pw, ...profile } = account
  return profile
}

/**
 * AuthProvider — wraps the entire app in main.jsx.
 * Holds user state and auth actions; any child component can access them via useAuth().
 */
export function AuthProvider({ children }) {
  // useState: React memory for "who is logged in right now?"
  // readStoredUser runs once on first render to restore login after refresh.
  const [user, setUser] = useState(readStoredUser)

  // One-time welcome popup data after e-club signup (not saved to sessionStorage).
  const [eclubWelcome, setEclubWelcome] = useState(null)

  /** Called from Login.jsx when the user submits the login form. */
  const login = (email, password) => {
    const match = findUserAccount(email, password)

    // if the match is null then return the error
    if (!match) {
      return { ok: false, error: 'Invalid email or password. Try a demo account below.' }
    }

    const profile = toProfile(match)

    // Update React state → all components using useAuth() re-render with new user.
    setUser(profile)

    // Persist to browser so refresh keeps the user logged in.
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
    return { ok: true }
  }

  /** Called from Home.jsx when someone joins the e-club. */
  const registerEclub = ({ name, email, zip }) => {
    const result = registerEclubMember({ name, email, zip })
    if (!result.ok) {
      return result
    }

    const profile = toProfile(result.member)
    setUser(profile)
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(profile))

    const welcome = {
      name: profile.name,
      email: profile.email,
      memberSince: profile.memberSince,
      password: result.password,
      coupon: result.member.coupons[0],
    }
    setEclubWelcome(welcome)

    return {
      ok: true,
      member: profile,
      password: result.password,
      coupon: result.member.coupons[0],
      welcome,
    }
  }

  const dismissEclubWelcome = () => {
    setEclubWelcome(null)
  }

  /** Called from Checkout.jsx when the user saves a delivery address. */
  const updateAddress = (newAddress) => {
    if (!user) {
      return { ok: false, error: 'You must be logged in to update your address.' }
    }

    const trimmed = newAddress.trim()
    if (!trimmed) {
      return { ok: false, error: 'Address cannot be empty.' }
    }

    const updated = { ...user, address: trimmed }
    setUser(updated)
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    updateEclubUserAddress(user.email, trimmed)

    return { ok: true, address: trimmed }
  }

  /** Called from Profile.jsx — clears login from React state and sessionStorage. */
  const logout = () => {
    setUser(null)
    setEclubWelcome(null)
    sessionStorage.removeItem(STORAGE_KEY)
  }

  /**
   * Everything we want to share app-wide goes into this object.
   * useMemo avoids creating a new object every render (helps performance).
   * Provider value={value} is what useContext(AuthContext) reads downstream.
   */
  const value = useMemo(
    () => ({
      user,                        // full profile object, or null if logged out
      isLoggedIn: Boolean(user),   // shortcut: true when user exists
      eclubWelcome,
      login,
      registerEclub,
      dismissEclubWelcome,
      updateAddress,
      logout,
    }),
    [user, eclubWelcome],
  )

  // Step 2: Put the shared value into the box. {children} = rest of the app (App.jsx).
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * Step 3: Custom hook so pages don't call useContext(AuthContext) directly.
 *
 * Example in Login.jsx:
 *   const { login } = useAuth()
 *   login(email, password)
 *
 * Example in Navbar.jsx:
 *   const { isLoggedIn, user } = useAuth()
 */
export function useAuth() {
  // useContext walks UP the component tree to find the nearest AuthContext.Provider.
  const context = useContext(AuthContext)

  // Safety check: useAuth only works inside <AuthProvider> (see main.jsx).
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}
