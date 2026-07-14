export interface MenuItem {
  id: string;
  name: string;
  price: number | string; // some items have double prices like ₹149 / ₹120 (with/without cheese or size)
  originalPriceText?: string;
  category: 'non-veg-burger' | 'veg-burger' | 'specials' | 'fries' | 'shakes-drinks';
  image: string;
  isBestSeller?: boolean;
  isPremium?: boolean;
  description: string;
}

export const menuItems: MenuItem[] = [
  // Non-Veg Burgers
  {
    id: 'nv1',
    name: 'B3 MAX CHICKEN',
    price: 139,
    category: 'non-veg-burger',
    image: '/images/max_chicken.jpg',
    isBestSeller: true,
    description: 'Our signature extra big chicken burger loaded with premium grilled chicken patty, fresh greens, and rich sauce.'
  },
  {
    id: 'nv2',
    name: 'B3 MINI CHICKEN',
    price: 110,
    category: 'non-veg-burger',
    image: '/images/max_chicken.jpg',
    description: 'A classic, compact chicken burger perfect for quick bites but packed with authentic flavor.'
  },
  {
    id: 'nv3',
    name: 'B3 SPICY CHICKEN',
    price: '149 / 120',
    category: 'non-veg-burger',
    image: '/images/max_chicken.jpg',
    description: 'Fiery grilled chicken patty topped with hot spicy sauces, jalapeños, and crisp lettuce.'
  },
  {
    id: 'nv4',
    name: 'B3 CHEESY CHICKEN',
    price: '169 / 130',
    category: 'non-veg-burger',
    image: '/images/max_chicken.jpg',
    isBestSeller: true,
    description: 'Loaded with a special chicken patty and overflowing with cheese slice and creamy cheese sauce.'
  },
  {
    id: 'nv5',
    name: 'B3 DOUBLE DECKER CHICKEN',
    price: 209,
    category: 'non-veg-burger',
    image: '/images/hero_burger.jpg',
    isPremium: true,
    description: 'Double chicken patties, double cheese slices, lettuce, and onions layered in a giant bun.'
  },
  {
    id: 'nv6',
    name: 'B3 CHICKEN CRUNCHY',
    price: 125,
    category: 'non-veg-burger',
    image: '/images/max_chicken.jpg',
    description: 'Extra-crispy fried chicken breast fillet topped with shredded lettuce and rich mayonnaise.'
  },
  {
    id: 'nv7',
    name: 'B3 MAX CHICKEN CRUNCHY',
    price: 154,
    category: 'non-veg-burger',
    image: '/images/max_chicken.jpg',
    isBestSeller: true,
    description: 'The ultimate crispy chicken experience with a larger golden-fried patty and special house sauce.'
  },
  {
    id: 'nv8',
    name: 'B3 BLACK BEAUTY LOADED',
    price: 209,
    category: 'non-veg-burger',
    image: '/images/hero_burger.jpg',
    isPremium: true,
    description: 'An unusual charcoal-infused black bun burger loaded with double patties, cheese, and spicy dressing.'
  },

  // Veg Burgers
  {
    id: 'v1',
    name: 'B3 MAX',
    price: 109,
    category: 'veg-burger',
    image: '/images/cheese_potato.jpg',
    isBestSeller: true,
    description: 'Maximum flavor! Premium crispy vegetable patty with melted cheese, lettuce, and tomatoes.'
  },
  {
    id: 'v2',
    name: 'B3 MINI',
    price: 80,
    category: 'veg-burger',
    image: '/images/cheese_potato.jpg',
    description: 'Our classic mini veg burger with a crispy potato patty, creamy mayo, and crisp lettuce.'
  },
  {
    id: 'v3',
    name: 'B3 VEG SPICY',
    price: '119 / 90',
    category: 'veg-burger',
    image: '/images/cheese_potato.jpg',
    description: 'A spicy twist with a crunchy vegetable patty, spicy chili spread, and jalapeños.'
  },
  {
    id: 'v4',
    name: 'B3 VEG CHEESY',
    price: '139 / 100',
    category: 'veg-burger',
    image: '/images/cheese_potato.jpg',
    isBestSeller: true,
    description: 'Super cheesy veg burger packed with liquid cheese sauce and a melted cheddar slice.'
  },
  {
    id: 'v5',
    name: 'B3 VEG DOUBLE DECKER',
    price: 149,
    category: 'veg-burger',
    image: '/images/cheese_potato.jpg',
    isPremium: true,
    description: 'Double veg patties, double cheese layers, sliced onions, tomatoes, and secret house dressing.'
  },
  {
    id: 'v6',
    name: 'B3 VEG CRUNCHY',
    price: 95,
    category: 'veg-burger',
    image: '/images/cheese_potato.jpg',
    description: 'A crispy vegetable patty featuring a golden breadcrumb coating, lettuce, and mayo.'
  },
  {
    id: 'v7',
    name: 'B3 VEG CRUNCHY MAXXX',
    price: 125,
    category: 'veg-burger',
    image: '/images/cheese_potato.jpg',
    description: 'An upgraded crispy veg burger with a larger patty, toasted bun, and tangy burger spread.'
  },
  {
    id: 'v8',
    name: 'B3 CHEESE POTATO',
    price: 90,
    category: 'veg-burger',
    image: '/images/cheese_potato.jpg',
    isBestSeller: true,
    description: 'A potato patty infused with melted cheese, topped with fresh veggies and mayonnaise.'
  },
  {
    id: 'v9',
    name: 'B3 PANEER CRUNCHY',
    price: 89,
    category: 'veg-burger',
    image: '/images/cheese_potato.jpg',
    isPremium: true,
    description: 'A rich and thick slab of crispy fried paneer, topped with spicy mayo and fresh lettuce.'
  },

  // Specials
  {
    id: 'sp1',
    name: 'CHEESE GARLIC BUN',
    price: 120,
    category: 'specials',
    image: '/images/cheese_garlic_bun.jpg',
    isBestSeller: true,
    description: 'Fresh bun baked with garlic butter, fresh parsley, and loaded with melted mozzarella cheese.'
  },
  {
    id: 'sp2',
    name: 'B3 CHICKEN CHEESE ROLL',
    price: 129,
    category: 'specials',
    image: '/images/cheese_garlic_bun.jpg',
    description: 'Juicy spiced chicken strips wrapped in a warm roll with melted cheese and mayonnaise.'
  },
  {
    id: 'sp3',
    name: 'B3 CHICKEN NUGGETS',
    price: 109,
    category: 'specials',
    image: '/images/french_fries.jpg',
    description: 'Golden-fried crispy chicken nuggets (8 pcs) served with a tangy mustard or garlic mayo dip.'
  },
  {
    id: 'sp4',
    name: 'CHEESE GARLIC BREAD',
    price: 120,
    category: 'specials',
    image: '/images/cheese_garlic_bun.jpg',
    description: 'Slices of toasted French bread, rubbed with garlic, butter, herbs, and bubbly toasted cheese.'
  },

  // Fries
  {
    id: 'fr1',
    name: 'FRENCH FRIES',
    price: 60,
    category: 'fries',
    image: '/images/french_fries.jpg',
    description: 'Hot, crispy golden french fries, lightly salted and served with ketchup.'
  },
  {
    id: 'fr2',
    name: 'MASALA FRIES',
    price: 70,
    category: 'fries',
    image: '/images/french_fries.jpg',
    description: 'Golden french fries tossed in a spicy, tangly blend of Indian masala spices.'
  },
  {
    id: 'fr3',
    name: 'PERI PERI FRIES',
    price: 70,
    category: 'fries',
    image: '/images/french_fries.jpg',
    description: 'Crispy fries dusted with a generous seasoning of hot and tangy African peri-peri spice.'
  },
  {
    id: 'fr4',
    name: 'CHEESY FRIES',
    price: 90,
    category: 'fries',
    image: '/images/french_fries.jpg',
    isBestSeller: true,
    description: 'Crispy fries completely smothered in warm, rich liquid cheddar cheese sauce.'
  },

  // Shakes & Drinks
  {
    id: 'sd1',
    name: 'CHOCOLATE SHAKE',
    price: 110,
    category: 'shakes-drinks',
    image: '/images/french_fries.jpg',
    description: 'Thick, creamy milkshake blended with premium dark chocolate sauce and vanilla ice cream.'
  },
  {
    id: 'sd2',
    name: 'COLD COFFEE',
    price: 70,
    category: 'shakes-drinks',
    image: '/images/french_fries.jpg',
    isBestSeller: true,
    description: 'Rich espresso blended with chilled milk, sugar, and ice, topped with cocoa powder.'
  },
  {
    id: 'sd3',
    name: 'STRAWBERRY SHAKE',
    price: 110,
    category: 'shakes-drinks',
    image: '/images/french_fries.jpg',
    description: 'Fresh strawberry compote blended with chilled milk and premium strawberry ice cream.'
  },
  {
    id: 'sd4',
    name: 'DRY FRUITS SHAKE',
    price: 130,
    category: 'shakes-drinks',
    image: '/images/french_fries.jpg',
    isPremium: true,
    description: 'A luxurious shake blended with almonds, cashews, pistachios, dates, and cardamom.'
  }
];

export const extrasData = [
  { name: 'B3 Special Mayo Dip', price: 20 },
  { name: 'B3 Veg Mayo Dip', price: 20 },
  { name: 'Cheesy Dip', price: 20 },
  { name: 'Thousand Island Dip', price: 20 },
  { name: 'Extra Cheese Slice', price: 20 },
  { name: 'Extra Veggies', price: 20 },
  { name: 'Extra Chicken Patty', price: 90 },
  { name: 'Extra Veg Patty', price: 65 },
  { name: 'Extra Egg Patty', price: 55 },
  { name: 'Toasted Bun', price: 20 }
];
