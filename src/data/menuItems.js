/**
 * menuItems.js — Dish list and categories for the /menu page
 *
 * BEGINNER GUIDE — how this file fits together:
 *
 * What it does:
 *   Exports MENU_ITEMS (every dish with price, image, category) and
 *   MENU_CATEGORIES (filter tabs like Starters, Mains). Images live in public/images/menu/.
 *
 * Imported by:
 *   - pages/Menu/Menu.jsx → MENU_ITEMS, MENU_CATEGORIES
 *
 * Example:
 *   import { MENU_ITEMS, MENU_CATEGORIES } from '../data/menuItems'
 *
 *   const starters = MENU_ITEMS.filter((item) => item.category === 'starters')
 *   MENU_CATEGORIES.map((cat) => cat.label)   // ['All Dishes', 'Starters', ...]
 *
 * Key concept — static data arrays:
 *   No API call — the menu is a JavaScript array you can filter and map over
 *   in React. Change prices here to update the whole app.
 */

export const MENU_CATEGORIES = [
  { id: 'all', label: 'All Dishes' },
  { id: 'starters', label: 'Starters' },
  { id: 'mains', label: 'Main Course' },
  { id: 'breads', label: 'Breads' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'beverages', label: 'Beverages' },
]

const MENU_IMG = '/images/menu'

// Public folder path — Vite serves /images/menu/*.jpg at this URL.
export const MENU_ITEMS = [
  {
    id: 'samosa',
    name: 'Crispy Samosa',
    description: 'Golden pastry filled with spiced potatoes & peas',
    price: 6.99,
    category: 'starters',
    image: `${MENU_IMG}/samosa.jpg`,
    badge: 'Crispy',
  },
  {
    id: 'paneer-tikka',
    name: 'Paneer Tikka',
    description: 'Char-grilled cottage cheese with mint chutney',
    price: 12.99,
    category: 'starters',
    image: `${MENU_IMG}/paneer-tikka.jpg`,
    badge: 'Tandoor',
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    description: 'Silky tomato-cream curry with tender chicken',
    price: 18.99,
    category: 'mains',
    image: `${MENU_IMG}/butter-chicken.jpg`,
    badge: 'Chef Pick',
  },
  {
    id: 'lamb-vindaloo',
    name: 'Lamb Vindaloo',
    description: 'Fiery Goan curry with slow-braised lamb',
    price: 19.99,
    category: 'mains',
    image: `${MENU_IMG}/lamb-vindaloo.jpg`,
    badge: 'Spicy',
  },
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    description: 'Fragrant basmati rice layered with saffron chicken',
    price: 17.99,
    category: 'mains',
    image: `${MENU_IMG}/chicken-biryani.jpg`,
    badge: 'Popular',
  },
  {
    id: 'palak-paneer',
    name: 'Palak Paneer',
    description: 'Creamed spinach with soft paneer cubes',
    price: 15.99,
    category: 'mains',
    image: `${MENU_IMG}/palak-paneer.jpg`,
    badge: 'Veg',
  },
  {
    id: 'dal-makhani',
    name: 'Dal Makhani',
    description: 'Slow-cooked black lentils finished with butter',
    price: 14.99,
    category: 'mains',
    image: `${MENU_IMG}/dal-makhani.jpg`,
    badge: 'Classic',
  },
  {
    id: 'garlic-naan',
    name: 'Garlic Naan',
    description: 'Clay-oven bread brushed with garlic butter',
    price: 4.99,
    category: 'breads',
    image: `${MENU_IMG}/garlic-naan.jpg`,
    badge: 'Fresh',
  },
  {
    id: 'tandoori-roti',
    name: 'Tandoori Roti',
    description: 'Whole-wheat flatbread baked in the tandoor',
    price: 3.99,
    category: 'breads',
    image: `${MENU_IMG}/tandoori-roti.jpg`,
  },
  {
    id: 'gulab-jamun',
    name: 'Gulab Jamun',
    description: 'Warm milk dumplings in rose-cardamom syrup',
    price: 7.99,
    category: 'desserts',
    image: `${MENU_IMG}/gulab-jamun.jpg`,
    badge: 'Sweet',
  },
  {
    id: 'mango-lassi',
    name: 'Mango Lassi',
    description: 'Chilled yogurt smoothie with ripe Alphonso mango',
    price: 5.99,
    category: 'beverages',
    image: `${MENU_IMG}/mango-lassi.jpg`,
    badge: 'Cool',
  },
  {
    id: 'masala-chai',
    name: 'Masala Chai',
    description: 'Spiced tea simmered with ginger, cardamom & milk',
    price: 4.49,
    category: 'beverages',
    image: `${MENU_IMG}/masala-chai.jpg`,
  },
]
