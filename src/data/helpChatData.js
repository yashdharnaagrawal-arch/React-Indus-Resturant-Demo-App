/**
 * helpChatData.js — Topics, replies, and helpline info for the help chat
 *
 * Imported by HelpChat.jsx → findAutoReply, HELPLINE, QUICK_TOPICS, WELCOME_MESSAGE
 *
 * Each topic can have a quick-reply button (label + userText) and/or keywords
 * for typed questions. findAutoReply() matches keywords — no AI API.
 */

export const HELPLINE = {
  label: 'Indus Valley Helpline',
  phone: '+1 (800) 555-4638',
  tel: '+18005554638',
  hours: 'Daily 9:00 AM – 10:00 PM CT',
}

export const WELCOME_MESSAGE =
  "Hi! I'm the Indus Valley assistant. Pick a topic below or type your question — I'll do my best to help."

export const FALLBACK_REPLY = `I'm not sure about that one. For personal help, call our helpline at ${HELPLINE.phone} (${HELPLINE.hours}).`

const CHAT_TOPICS = [
  {
    id: 'hours',
    label: 'Opening hours',
    userText: 'What are your opening hours?',
    keywords: ['hour', 'open', 'close', 'time'],
    reply:
      'Most locations are open 11:00 AM – 10:00 PM daily. Weekend buffet runs Fri–Sun 11:30 AM – 9:30 PM. Hours may vary by location — check the Locations page.',
  },
  {
    id: 'pickup',
    label: 'Order pickup',
    userText: 'How does order pickup work?',
    keywords: ['pickup', 'pick up', 'collect'],
    reply:
      "Tap Order Pickup in the navbar, add items from the Menu, then checkout. You'll get an estimated ready time on your profile after placing the order.",
  },
  {
    id: 'delivery',
    label: 'Order delivery',
    userText: 'How does delivery work?',
    keywords: ['deliver', 'delivery', 'address'],
    reply:
      'Tap Order Delivery, build your cart, and enter your address at checkout. You can add or modify your delivery address before placing the order.',
  },
  {
    id: 'coupons',
    label: 'Coupons & eClub',
    userText: 'How do coupons work?',
    keywords: ['coupon', 'discount', 'eclub', 'offer', 'promo'],
    reply:
      'Sign in to use account-specific coupons at checkout. Join our eClub on the homepage for a welcome offer. Each user can apply one coupon per order.',
  },
  {
    id: 'buffet',
    label: 'Weekend buffet',
    userText: 'Tell me about the weekend buffet.',
    keywords: ['buffet', 'weekend'],
    reply:
      'The Legendary Weekend Buffet is back Fri–Sun! Adults from $24.99, unlimited refills. Visit the Weekend Buffet page from the homepage promo for full details.',
  },
  {
    id: 'catering',
    label: 'Catering',
    userText: 'Do you offer catering?',
    keywords: ['cater', 'event', 'party', 'wedding'],
    reply:
      'Yes — we offer Silver, Gold, and Platinum catering packages for events of all sizes. Visit the Catering page for menus, pricing, and FAQs.',
  },
  {
    id: 'locations',
    label: 'Find a restaurant',
    userText: 'How do I find a nearby location?',
    keywords: ['location', 'near', 'franchise', 'restaurant', 'map'],
    reply:
      "Go to Locations in the navbar, enter your address or zip code, and we'll show the nearest Indus Valley franchises on the map.",
  },
  {
    id: 'helpline',
    keywords: ['phone', 'call', 'helpline', 'contact', 'help'],
    reply: `Call our helpline at ${HELPLINE.phone}. We're available ${HELPLINE.hours}.`,
  },
  {
    id: 'menu',
    keywords: ['menu', 'food', 'order'],
    reply:
      'Browse our full menu from the Menu link in the navbar. Add items to your cart and proceed to checkout when ready.',
  },
  {
    id: 'login',
    keywords: ['login', 'sign in', 'account', 'password'],
    reply:
      'Use Sign In in the navbar. Demo accounts are listed on the login page. eClub members receive a password when they sign up.',
  },
]

/** Topics with a label — shown as quick-reply buttons in HelpChat. */
export const QUICK_TOPICS = CHAT_TOPICS.filter((topic) => topic.label)

export function findAutoReply(text) {
  const lower = text.trim().toLowerCase()
  if (!lower) return null

  const match = CHAT_TOPICS.find((topic) =>
    topic.keywords.some((kw) => lower.includes(kw))
  )

  // ?. (optional chaining) — safe access when match may be undefined:
  //   return match.reply        ❌ crashes if no keyword matched
  //   return match?.reply       ✅ returns undefined instead of crashing
  //
  // ?? (nullish coalescing) — use FALLBACK_REPLY when the left side is null/undefined:
  //   match?.reply ?? FALLBACK_REPLY  → topic reply if found, else fallback message
  return match?.reply ?? FALLBACK_REPLY
}
