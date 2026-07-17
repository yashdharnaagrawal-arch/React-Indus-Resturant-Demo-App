/**
 * Menu.jsx — Menu page: browse dishes, filter by category, build cart
 *
 * BEGINNER GUIDE:
 *   URL: /menu  (optional: ?order=pickup|delivery, ?category=starters)
 *
 *   Tap a dish → addToCart → cart sidebar updates → Proceed to Checkout
 *   Not logged in? → sent to /login first, then /checkout
 */

import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import MenuCart from './MenuCart'
import { useAuth } from '../../context/AuthContext'
import { loadCart, saveCart } from '../../utils/cartStorage'
import {
  loadOrderPreference,
  saveOrderPreference,
  setOrderType,
} from '../../utils/orderPreferences'
import { MENU_ITEMS, MENU_CATEGORIES } from '../../data/menuItems'
import './Menu.css'

/** Build list of category sections + their dishes for the active filter. */
function getMenuSections(categoryId) {
  // "All Dishes" → show every category except the "all" tab itself
  const categories =
    categoryId === 'all'
      ? MENU_CATEGORIES.filter((cat) => cat.id !== 'all')
      : MENU_CATEGORIES.filter((cat) => cat.id === categoryId)

  return categories
    .map((category) => ({
      ...category,
      items: MENU_ITEMS.filter((item) => item.category === category.id),
    }))
    .filter((section) => section.items.length > 0)
}

function Menu() {
  const navigate = useNavigate()
  const { isLoggedIn, user } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()

  const [cartItems, setCartItems] = useState(loadCart)
  const [orderPref, setOrderPref] = useState(loadOrderPreference)
  const [cartOpen, setCartOpen] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 1200,
  )

  const activeCategory = searchParams.get('category') || 'all'
  const orderParam = searchParams.get('order')
  const menuSections = getMenuSections(activeCategory)

  const orderModeLabel = orderPref.type === 'pickup' ? 'Pickup' : 'Delivery'
  const userAddress = user?.address || ''

  // Home page links like /menu?order=delivery — save pickup vs delivery choice.
  useEffect(() => {
    if (orderParam !== 'pickup' && orderParam !== 'delivery') return

    setOrderType(orderParam)

    const savedPref = loadOrderPreference()
    const updatedPref = {
      ...savedPref,
      type: orderParam,
      address: savedPref.address || userAddress,
    }

    saveOrderPreference(updatedPref)
    setOrderPref(updatedPref)
  }, [orderParam, userAddress])

  // Whenever cart changes, save it to sessionStorage.
  useEffect(() => {
    saveCart(cartItems)
  }, [cartItems])

  function addToCart(dish) {
    setCartItems((previousItems) => {
      const existingItem = previousItems.find((item) => item.id === dish.id)

      if (existingItem) {
        return previousItems.map((item) =>
          item.id === dish.id ? { ...item, qty: item.qty + 1 } : item,
        )
      }

      return [...previousItems, { ...dish, qty: 1 }]
    })

    setCartOpen(true)
  }

  function removeFromCart(dishId) {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.id === dishId ? { ...item, qty: item.qty - 1 } : item,
        )
        .filter((item) => item.qty > 0),
    )
  }

  function clearCart() {
    setCartItems([])
  }

  function toggleCart() {
    setCartOpen((wasOpen) => !wasOpen)
  }

  function handleCategoryClick(categoryId) {
    if (categoryId === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ category: categoryId })
    }
  }

  function handleCheckout() {
    if (cartItems.length === 0) return

    saveCart(cartItems)

    if (!isLoggedIn) {
      navigate('/login?redirect=/checkout')
      return
    }

    navigate('/checkout')
  }

  function handleDishImageError(event) {
    event.currentTarget.src = '/images/menu/fallback.jpg'
  }

  return (
    <div className="menu-page">
      <Navbar />

      {/* Hero banner */}
      <section className="menu-hero">
        <div className="menu-hero-glow" />
        <div className="menu-hero-content">
          <p className="menu-hero-eyebrow">Indus Valley Resturant</p>
          <h1 className="menu-hero-title">
            Our
            <br />
            <em>Menu</em>
          </h1>
          <p className="menu-hero-subtitle">
            Browse by section — tap any dish to add it to your cart.
          </p>
          <p className="menu-hero-order-mode">
            Ordering for: <strong>{orderModeLabel}</strong>
          </p>
        </div>
      </section>

      <section className="menu-main">
        {/* Category filter pills: All, Starters, Mains, etc. */}
        <div className="menu-filters">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id
            const buttonClass = isActive
              ? 'menu-filter-btn is-active'
              : 'menu-filter-btn'

            return (
              <button
                key={cat.id}
                type="button"
                className={buttonClass}
                onClick={() => handleCategoryClick(cat.id)}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        <div className="menu-layout">
          {/* Dish list grouped by category */}
          <div className="menu-list-section">
            {menuSections.map((section) => (
              <section
                key={section.id}
                id={`menu-${section.id}`}
                className="menu-category-block"
              >
                <header className="menu-category-header">
                  <h2>{section.label}</h2>
                  <span className="menu-category-count">
                    {section.items.length} item
                    {section.items.length === 1 ? '' : 's'}
                  </span>
                </header>

                <ul className="menu-dish-list">
                  {section.items.map((dish, index) => (
                    <li key={dish.id}>
                      <button
                        type="button"
                        className="menu-dish-row"
                        onClick={() => addToCart(dish)}
                        style={{ '--dish-delay': `${index * 0.06}s` }}
                      >
                        <div className="menu-dish-img-wrap">
                          <div className="menu-dish-img-ring" />
                          <img
                            className="menu-dish-img"
                            src={dish.image}
                            alt={dish.name}
                            loading="lazy"
                            width={110}
                            height={110}
                            onError={handleDishImageError}
                          />
                        </div>

                        <div className="menu-dish-details">
                          <div className="menu-dish-details-top">
                            <h3>{dish.name}</h3>
                            {dish.badge && (
                              <span className="menu-dish-badge">{dish.badge}</span>
                            )}
                          </div>
                          <p>{dish.description}</p>
                          <div className="menu-dish-footer">
                            <span className="menu-dish-price">
                              ${dish.price.toFixed(2)}
                            </span>
                            <span className="menu-dish-add">+ Add to Cart</span>
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          {/* Cart sidebar — child component */}
          <MenuCart
            items={cartItems}
            onAdd={addToCart}
            onRemove={removeFromCart}
            onClear={clearCart}
            onCheckout={handleCheckout}
            isOpen={cartOpen}
            onToggle={toggleCart}
          />
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Menu
