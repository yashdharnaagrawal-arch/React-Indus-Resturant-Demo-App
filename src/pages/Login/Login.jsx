/**
 * Login.jsx — Sign-in page (demo accounts for testing)
 *
 * BEGINNER GUIDE — how this page fits together:
 *
 * 1. URL route: "/login" (optional query: ?redirect=/checkout or ?redirect=/profile)
 * 2. What the user sees: email/password form, demo account buttons, link back to Menu
 * 3. Main imports:
 *    - useAuth()           → login() checks credentials and updates global auth state
 *    - useSearchParams()   → reads ?redirect= so checkout can send users here first
 *    - getDemoLoginHints() → lists test accounts from userRegistry (no real backend)
 *    - Navbar, Footer      → same chrome as other pages
 * 4. Simple user flow:
 *    Menu → Proceed to Checkout (not logged in) → /login?redirect=/checkout
 *    → user signs in → handleSubmit() → navigate(redirectTo) → Checkout opens
 *
 * Demo flow:
 *   Menu → Checkout blocked → Login → fill demo account → Checkout → Place Order
 */

import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Container, Form, Alert } from 'react-bootstrap'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { useAuth } from '../../context/AuthContext'
import { getDemoLoginHints } from '../../utils/userRegistry'
import './Login.css'

function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // useAuth() reads shared auth state from AuthProvider (see context/AuthContext.jsx).
  // We only need login here; Navbar uses isLoggedIn/user from the same context.
  const { login } = useAuth()

  const redirectTo = searchParams.get('redirect') || '/profile'
  const demoAccounts = getDemoLoginHints()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    // login() lives in AuthContext — it checks userRegistry, then saves user to
    // React state + sessionStorage so the whole app sees the logged-in user.
    const result = login(email, password)
    if (!result.ok) {
      setError(result.error)
      setSubmitting(false)
      return
    }

    navigate(redirectTo, { replace: true })
  }

  /** Demo helper — one click fills email/password so testers skip typing. */
  const fillDemo = (account) => {
    setEmail(account.email)
    setPassword(account.password)
    setError('')
  }

  return (
    <div className="login-page">
      <Navbar />

      <Container className="login-container">
        <div className="login-card">
          <p className="login-eyebrow">Welcome back</p>
          <h1 className="login-title">Sign In</h1>
          <p className="login-subtitle">
            Log in to proceed to checkout and view your profile.
          </p>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit} className="login-form">
            <Form.Group className="mb-3" controlId="login-email">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="login-password">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                autoComplete="current-password"
              />
            </Form.Group>

            <button type="submit" className="login-submit" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign In'}
            </button>
          </Form>

          <div className="login-demo-box">
            <h2>Demo accounts (for testing)</h2>
            <ul className="login-demo-list">
              {demoAccounts.map((account) => (
                <li key={account.email}>
                  <button
                    type="button"
                    className="login-demo-btn"
                    onClick={() => fillDemo(account)}
                  >
                    <strong>
                      {account.name}
                      {account.isEclubMember ? ' (eClub)' : ''}
                    </strong>
                    <span>{account.email}</span>
                    <span>Password: {account.password}</span>
                    <span>Member since: {account.memberSince}</span>
                    {account.coupons.length > 0 ? (
                      <span>
                        Coupons:{' '}
                        {account.coupons
                          .map((c) => `${c.code} (${c.label})`)
                          .join(' · ')}
                      </span>
                    ) : (
                      <span>No coupons on this account</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <p className="login-back">
            <Link to="/menu">← Back to Menu</Link>
          </p>
        </div>
      </Container>

      <Footer />
    </div>
  )
}

export default Login
