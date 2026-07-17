/**
 * MenuCart.jsx — Shopping cart sidebar (child of Menu.jsx, not its own route)
 *
 * BEGINNER GUIDE — how this component fits together:
 *
 * 1. URL route: none — rendered inside Menu at "/menu" (see Menu.jsx layout)
 * 2. What the user sees: floating cart button, slide-out panel, qty +/- , totals, checkout
 * 3. Main imports:
 *    - MenuCart.css only — all data/actions come from parent via props (items, onAdd, etc.)
 *    - Parent (Menu.jsx) owns cart state + cartStorage; this file only displays and delegates
 * 4. Simple user flow:
 *    User adds dish on Menu → parent passes items here → user taps +/−
 *    → onAdd/onRemove callbacks update parent state → "Proceed to Checkout"
 *    → onCheckout() in Menu.jsx handles login redirect or /checkout
 *
 * Demo flow:
 *   Menu → add dish → cart opens → adjust qty → Proceed to Checkout
 */

import './MenuCart.css'

function formatPrice(amount) {
  return `$${amount.toFixed(2)}`
}

function MenuCart({ items, onAdd, onRemove, onClear, onCheckout, isOpen, onToggle }) {
  // Totals are computed here for display only — Checkout recalculates via getCartTotals().
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const tax = subtotal * 0.08
  const total = subtotal + tax
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0)

  return (
    <>
      <button
        type="button"
        className={`menu-cart-toggle${itemCount > 0 ? ' has-items' : ''}`}
        onClick={onToggle}
        aria-label={`Open cart with ${itemCount} items`}
      >
        <span className="menu-cart-toggle-icon" aria-hidden="true">
          🛒
        </span>
        <span className="menu-cart-toggle-label">Cart</span>
        {itemCount > 0 && <span className="menu-cart-badge">{itemCount}</span>}
      </button>

      <aside
        className={`menu-cart${isOpen ? ' is-open' : ''}`}
        aria-label="Order cart"
      >
        <div className="menu-cart-header">
          <div>
            <h2>Your Order</h2>
            <p>{itemCount === 0 ? 'Cart is empty' : `${itemCount} item${itemCount === 1 ? '' : 's'}`}</p>
          </div>
          <button
            type="button"
            className="menu-cart-close"
            onClick={onToggle}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        <div className="menu-cart-body">
          {items.length === 0 ? (
            <div className="menu-cart-empty">
              <span className="menu-cart-empty-icon" aria-hidden="true">
                🍽️
              </span>
              <p>Browse our menu and add your favorites.</p>
            </div>
          ) : (
            <ul className="menu-cart-list">
              {items.map((item) => (
                <li key={item.id} className="menu-cart-line">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="menu-cart-thumb"
                    onError={(e) => {
                      e.currentTarget.src = '/images/menu/fallback.jpg'
                    }}
                  />
                  <div className="menu-cart-line-info">
                    <span className="menu-cart-line-name">{item.name}</span>
                    <span className="menu-cart-line-price">
                      {formatPrice(item.price)} each
                    </span>
                    <div className="menu-cart-qty">
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove one ${item.name}`}
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onAdd(item)}
                        aria-label={`Add one ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <span className="menu-cart-line-total">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="menu-cart-footer">
          <div className="menu-cart-totals">
            <div className="menu-cart-total-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="menu-cart-total-row">
              <span>Tax (8%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="menu-cart-total-row menu-cart-total-row--grand">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>

          {/* onCheckout is Menu.handleCheckout — login gate lives in parent, not here */}
          <button
            type="button"
            className="menu-cart-checkout"
            disabled={items.length === 0}
            onClick={onCheckout}
          >
            Proceed to Checkout
          </button>

          {items.length > 0 && (
            <button type="button" className="menu-cart-clear" onClick={onClear}>
              Clear Cart
            </button>
          )}
        </div>
      </aside>

      {isOpen && (
        <button
          type="button"
          className="menu-cart-backdrop"
          onClick={onToggle}
          aria-label="Close cart overlay"
        />
      )}
    </>
  )
}

export default MenuCart
