/**
 * homeLinks.js — Build links that scroll to homepage sections
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * What it does:
 *   Turns a section id like "buffet" into a React Router path "/#buffet" so
 *   Footer and Home can link to anchored sections on the homepage.
 *
 * Imported by:
 *   - components/Footer/Footer.jsx → homeSectionTo
 *   - pages/Home/Home.jsx          → homeSectionTo
 *
 * Example:
 *   import { Link } from 'react-router-dom'
 *   import { homeSectionTo } from '../utils/homeLinks'
 *
 *   <Link to={homeSectionTo('buffet')}>Weekend Buffet</Link>
 *   // navigates to /#buffet — Home.jsx scrolls to that section
 *
 * Key concept — hash links in React Router:
 *   The path is "/" plus a hash (#section). React Router changes the URL;
 *   the browser scrolls to the element with id="section" on the Home page.
 */

export function homeSectionTo(hash) {
  // Ensure hash always starts with # for browser anchor scrolling.
  const clean = hash.startsWith('#') ? hash : `#${hash}`
  return `/${clean}`
}
