import { 
  MenuItem, Table, Order, Ingredient, Employee, 
  RestaurantSettings, FeedbackReview, BackupRecord 
} from './types';

// ==========================================
// SEED DATA INITIALIZERS
// ==========================================

const INITIAL_MENU_ITEMS: MenuItem[] = [
  // PIZZA
  {
    id: 'dish_1',
    name: 'Truffle Mushroom Sourdough Pizza',
    description: 'Crisp 72-hour fermented sourdough base, wild forest chantarelles, porcini cream, fresh fior di latte, and shaved black summer truffles.',
    price: 18.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60',
    available: true,
    isFavorite: true,
    rating: 4.9,
    reviewsCount: 142,
    calories: 680,
    cookingTime: 12,
    spiceLevel: 0,
    isBestseller: true,
    vegType: 'Veg',
    ingredients: [
      { ingredientId: 'ing_1', quantityNeeded: 0.25 },
      { ingredientId: 'ing_2', quantityNeeded: 0.15 },
      { ingredientId: 'ing_3', quantityNeeded: 0.10 },
      { ingredientId: 'ing_6', quantityNeeded: 0.10 }
    ]
  },
  {
    id: 'dish_1b',
    name: 'Calabrian Devil Hot Pizza',
    description: 'Spicy Calabrian salami, organic honey drizzle, San Marzano marinara, smoked scamorza, fresh basil on char-speckled crust.',
    price: 19.49,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.8,
    reviewsCount: 96,
    calories: 740,
    cookingTime: 11,
    spiceLevel: 2,
    isChefSpecial: true,
    vegType: 'Non-Veg',
    ingredients: [
      { ingredientId: 'ing_1', quantityNeeded: 0.25 },
      { ingredientId: 'ing_2', quantityNeeded: 0.12 }
    ]
  },

  // BURGER
  {
    id: 'dish_2',
    name: 'Spicy Wagyu Smash Burger',
    description: 'Double A5 Wagyu smash patties, vintage red cheddar, caramelized onion jam, pickled jalapeños, and secret smoked truffle aioli on toasted brioche.',
    price: 16.49,
    category: 'Burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60',
    available: true,
    isFavorite: true,
    rating: 4.9,
    reviewsCount: 310,
    calories: 850,
    cookingTime: 10,
    spiceLevel: 1,
    isBestseller: true,
    vegType: 'Non-Veg',
    ingredients: [
      { ingredientId: 'ing_4', quantityNeeded: 0.20 },
      { ingredientId: 'ing_2', quantityNeeded: 0.05 },
      { ingredientId: 'ing_8', quantityNeeded: 0.04 }
    ]
  },
  {
    id: 'dish_2b',
    name: 'Smokehouse Avocado Vegan Burger',
    description: 'Premium house-crafted plant patty, sliced hass avocado, heirloom tomato, dynamic garden greens, and garlic emulsion.',
    price: 14.99,
    category: 'Burger',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.7,
    reviewsCount: 88,
    calories: 610,
    cookingTime: 9,
    spiceLevel: 0,
    vegType: 'Veg',
    ingredients: [
      { ingredientId: 'ing_1', quantityNeeded: 0.10 }
    ]
  },

  // PASTA
  {
    id: 'dish_3',
    name: 'Truffle Cream Wild Fettuccine',
    description: 'Hand-pulled artisanal egg fettuccine, sautéed porcini and chanterelle forest mushrooms, rich cream, and grana padano.',
    price: 16.99,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.8,
    reviewsCount: 115,
    calories: 590,
    cookingTime: 14,
    spiceLevel: 0,
    vegType: 'Veg',
    ingredients: [
      { ingredientId: 'ing_5', quantityNeeded: 0.15 },
      { ingredientId: 'ing_6', quantityNeeded: 0.12 }
    ]
  },
  {
    id: 'dish_3b',
    name: 'Lobster & Crab Seafood Linguine',
    description: 'Fresh Maine lobster tail chunks, blue crab meat, heirloom cherry tomatoes, simmered in a rich garlic-white wine reduction.',
    price: 24.99,
    category: 'Pasta',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.9,
    reviewsCount: 74,
    calories: 620,
    cookingTime: 16,
    spiceLevel: 1,
    isChefSpecial: true,
    vegType: 'Non-Veg',
    ingredients: [
      { ingredientId: 'ing_5', quantityNeeded: 0.05 }
    ]
  },

  // SANDWICH
  {
    id: 'dish_10',
    name: 'Artisanal Truffle Grilled Cheese',
    description: 'Triple-cream brie, mature English cheddar, and fresh black truffle honey sandwiched between thick-cut golden sourdough.',
    price: 12.99,
    category: 'Sandwich',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.7,
    reviewsCount: 56,
    calories: 510,
    cookingTime: 8,
    spiceLevel: 0,
    vegType: 'Veg',
    ingredients: [
      { ingredientId: 'ing_1', quantityNeeded: 0.15 }
    ]
  },
  {
    id: 'dish_11',
    name: 'Smoked Salmon Avocado Croissant',
    description: 'House-cured Atlantic salmon, crushed avocado, soft-poached free-range egg, and hollandaise inside a warm, flaky butter croissant.',
    price: 15.99,
    category: 'Sandwich',
    image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.9,
    reviewsCount: 112,
    calories: 460,
    cookingTime: 7,
    spiceLevel: 0,
    isChefSpecial: true,
    vegType: 'Non-Veg',
    ingredients: []
  },

  // INDIAN & BIRYANI
  {
    id: 'dish_4',
    name: 'Signature Saffron Lamb Biryani',
    description: 'Royal recipe basmati rice layered with slow-simmered spiced grass-fed lamb, caramelized sweet shallots, mint leaves, and hand-plucked saffron.',
    price: 22.99,
    category: 'Biryani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&auto=format&fit=crop&q=60',
    available: true,
    isFavorite: true,
    rating: 4.9,
    reviewsCount: 280,
    calories: 820,
    cookingTime: 22,
    spiceLevel: 2,
    isBestseller: true,
    vegType: 'Non-Veg',
    ingredients: [
      { ingredientId: 'ing_9', quantityNeeded: 0.20 },
      { ingredientId: 'ing_10', quantityNeeded: 0.002 }
    ]
  },
  {
    id: 'dish_12',
    name: 'Butter Chicken & Sourdough Naan',
    description: 'Clay-oven tandoori chicken chunks simmered in a velvety, buttery tomato gravy with fenugreek leaves, served with hand-stretched garlic naan.',
    price: 19.99,
    category: 'Indian',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.9,
    reviewsCount: 395,
    calories: 780,
    cookingTime: 18,
    spiceLevel: 1,
    isBestseller: true,
    vegType: 'Non-Veg',
    ingredients: [
      { ingredientId: 'ing_5', quantityNeeded: 0.10 }
    ]
  },
  {
    id: 'dish_13',
    name: 'Paneer Butter Masala Duo',
    description: 'Premium organic cottage cheese blocks cooked in a smooth, honey-infused cashew tomato reduction, topped with hand-torn fresh cilantro.',
    price: 17.99,
    category: 'Indian',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.8,
    reviewsCount: 160,
    calories: 610,
    cookingTime: 15,
    spiceLevel: 1,
    vegType: 'Veg',
    ingredients: [
      { ingredientId: 'ing_5', quantityNeeded: 0.08 }
    ]
  },

  // BBQ & KEBABS
  {
    id: 'dish_14',
    name: 'Malai Chicken Tikka Skewer',
    description: 'Melt-in-mouth chicken cubes marinated in heavy cardamon cream, royal saffron, white pepper, slow-grilled over charcoal embers.',
    price: 16.99,
    category: 'Kebabs',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.8,
    reviewsCount: 135,
    calories: 490,
    cookingTime: 15,
    spiceLevel: 1,
    isChefSpecial: true,
    vegType: 'Non-Veg',
    ingredients: []
  },
  {
    id: 'dish_15',
    name: 'Honey Glazed Smoked BBQ Ribs',
    description: 'Slow-smoked hickory pork ribs slathered in an organic wild forest honey and dark soy BBQ glaze, falling off the bone.',
    price: 24.99,
    category: 'BBQ',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.9,
    reviewsCount: 198,
    calories: 980,
    cookingTime: 25,
    spiceLevel: 1,
    isBestseller: true,
    vegType: 'Non-Veg',
    ingredients: []
  },

  // CHINESE
  {
    id: 'dish_16',
    name: 'Szechuan Chili Wontons',
    description: 'Silky wheat wrappers stuffed with chicken and scallions, doused in a rich roasted chili sediment oil, dark vinegar, and toasted sesame.',
    price: 11.99,
    category: 'Chinese',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.8,
    reviewsCount: 220,
    calories: 340,
    cookingTime: 10,
    spiceLevel: 3,
    isBestseller: true,
    vegType: 'Non-Veg',
    ingredients: []
  },

  // SEAFOOD
  {
    id: 'dish_17',
    name: 'Pan-Seared Chilean Sea Bass',
    description: 'Wild Chilean sea bass with crispy skin, served over creamed edamame, infused with a clean ginger-lemongrass dashi reduction.',
    price: 29.99,
    category: 'Seafood',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.9,
    reviewsCount: 92,
    calories: 420,
    cookingTime: 18,
    spiceLevel: 0,
    isChefSpecial: true,
    vegType: 'Non-Veg',
    ingredients: []
  },

  // DESSERTS
  {
    id: 'dish_7',
    name: 'Deconstructed Velvet Tiramisu',
    description: 'Lightly whipped sweet mascarpone mousse, double espresso-drenched savoiardi fingers, grand-cru cocoa powder dusting, gold leaf foil.',
    price: 9.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.9,
    reviewsCount: 165,
    calories: 380,
    cookingTime: 5,
    spiceLevel: 0,
    vegType: 'Veg',
    ingredients: [
      { ingredientId: 'ing_5', quantityNeeded: 0.08 },
      { ingredientId: 'ing_7', quantityNeeded: 0.01 }
    ]
  },
  {
    id: 'dish_8',
    name: 'Molten Grand-Cru Lava Fondant',
    description: 'Warm liquid-centered Valrhona dark chocolate cake served with a generous scoop of Madagascan organic vanilla bean gelato.',
    price: 10.49,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.9,
    reviewsCount: 210,
    calories: 460,
    cookingTime: 8,
    spiceLevel: 0,
    isBestseller: true,
    vegType: 'Veg',
    ingredients: [
      { ingredientId: 'ing_5', quantityNeeded: 0.05 }
    ]
  },

  // BEVERAGES
  {
    id: 'dish_5',
    name: 'Cold-Pressed Cucumber Mint Elixir',
    description: 'Pure cooling organic cucumber, wild garden spearmint, green apple juice, and a spritz of lime, extracted hourly.',
    price: 6.49,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1536882240095-0379873feb4e?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.7,
    reviewsCount: 64,
    calories: 90,
    cookingTime: 3,
    spiceLevel: 0,
    vegType: 'Veg',
    ingredients: []
  },
  {
    id: 'dish_6',
    name: 'Single-Origin Espresso Tonic',
    description: 'Double shot of volcanic Ethiopian espresso floated on artisan fever-tree tonic, served ice cold with a thin candied blood orange twist.',
    price: 5.99,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.8,
    reviewsCount: 110,
    calories: 45,
    cookingTime: 2,
    spiceLevel: 0,
    vegType: 'Veg',
    ingredients: [
      { ingredientId: 'ing_7', quantityNeeded: 0.02 }
    ]
  },
  {
    id: 'dish_18',
    name: 'Hibiscus Passionfruit Mocktail',
    description: 'Brewed premium hibiscus petals, hand-scraped fresh passionfruit pulp, dynamic lime zest, finished with sparkling water.',
    price: 7.49,
    category: 'Beverages',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.8,
    reviewsCount: 95,
    calories: 120,
    cookingTime: 4,
    spiceLevel: 0,
    isChefSpecial: true,
    vegType: 'Veg',
    ingredients: []
  },

  // SPECIAL / COMBOS
  {
    id: 'dish_combo_1',
    name: 'Gourmet Grand Slam Meal Combo',
    description: 'Our world-famous Spicy Wagyu Smash Burger paired with signature hand-cut truffle parmesan steak fries and a cold-pressed elixir.',
    price: 21.99,
    category: 'Combos',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=60',
    available: true,
    rating: 4.9,
    reviewsCount: 245,
    calories: 1120,
    cookingTime: 12,
    spiceLevel: 1,
    isBestseller: true,
    vegType: 'Non-Veg',
    ingredients: []
  }
];

const INITIAL_TABLES: Table[] = [
  { id: 1, name: 'Table 1', capacity: 2, status: 'Occupied', mergedWith: null, currentCustomerName: 'Jonathan Davis' },
  { id: 2, name: 'Table 2', capacity: 4, status: 'Available', mergedWith: null },
  { id: 3, name: 'Table 3', capacity: 4, status: 'Reserved', mergedWith: null, currentCustomerName: 'Sophia Miller' },
  { id: 4, name: 'Table 4', capacity: 6, status: 'Occupied', mergedWith: null, currentCustomerName: 'William Vance' },
  { id: 5, name: 'Table 5', capacity: 2, status: 'Available', mergedWith: null },
  { id: 6, name: 'Table 6', capacity: 8, status: 'Available', mergedWith: null },
  { id: 7, name: 'Table 7', capacity: 4, status: 'Available', mergedWith: null },
  { id: 8, name: 'Table 8', capacity: 2, status: 'Reserved', mergedWith: null, currentCustomerName: 'Marcus Aurelius' }
];

const INITIAL_INGREDIENTS: Ingredient[] = [
  { id: 'ing_1', name: 'Premium Sourdough Flour', currentStock: 120, minStock: 35, unit: 'kg', expiryDate: '2026-09-15', supplierName: 'Global Mills Corp', pricePerUnit: 1.80 },
  { id: 'ing_2', name: 'Artisanal Mozzarella Cheese', currentStock: 48, minStock: 15, unit: 'kg', expiryDate: '2026-07-20', supplierName: 'Dairy Fields Farms', pricePerUnit: 8.50 },
  { id: 'ing_3', name: 'San Marzano Tomato Sauce', currentStock: 65, minStock: 20, unit: 'liters', expiryDate: '2026-12-01', supplierName: 'Roma Imports Co', pricePerUnit: 4.20 },
  { id: 'ing_4', name: 'A5 Grade Wagyu Beef', currentStock: 7.2, minStock: 10, unit: 'kg', expiryDate: '2026-07-04', supplierName: 'Apex Premium Meats', pricePerUnit: 65.00 },
  { id: 'ing_5', name: 'Organic Fresh Cream', currentStock: 14, minStock: 8, unit: 'liters', expiryDate: '2026-07-06', supplierName: 'Dairy Fields Farms', pricePerUnit: 3.50 },
  { id: 'ing_6', name: 'Fresh Forest Mushrooms', currentStock: 3.5, minStock: 6, unit: 'kg', expiryDate: '2026-07-01', supplierName: 'Green Grove Produce', pricePerUnit: 12.00 },
  { id: 'ing_7', name: 'Single-Origin Coffee Beans', currentStock: 25, minStock: 5, unit: 'kg', expiryDate: '2026-07-03', supplierName: 'Equator Coffee Roasters', pricePerUnit: 22.00 },
  { id: 'ing_8', name: 'Smoked Honey Bacon', currentStock: 18, minStock: 10, unit: 'kg', expiryDate: '2026-07-15', supplierName: 'Apex Premium Meats', pricePerUnit: 14.00 },
  { id: 'ing_9', name: 'Long Grain Basmati Rice', currentStock: 95, minStock: 25, unit: 'kg', expiryDate: '2027-01-10', supplierName: 'Asian Spice Traders', pricePerUnit: 2.50 },
  { id: 'ing_10', name: 'Pure Kashmiri Saffron', currentStock: 0.12, minStock: 0.20, unit: 'kg', expiryDate: '2027-05-18', supplierName: 'Asian Spice Traders', pricePerUnit: 4500.00 }
];

const INITIAL_SUPPLIERS = [
  { id: 'sup_1', name: 'Dairy Fields Farms', contact: '+1-555-0192', email: 'orders@dairyfields.com', ingredientsProvided: ['Artisanal Mozzarella Cheese', 'Organic Fresh Cream'] },
  { id: 'sup_2', name: 'Apex Premium Meats', contact: '+1-555-0144', email: 'sales@apexmeats.com', ingredientsProvided: ['A5 Grade Wagyu Beef', 'Smoked Honey Bacon'] },
  { id: 'sup_3', name: 'Roma Imports Co', contact: '+1-555-0188', email: 'roma@imports.com', ingredientsProvided: ['San Marzano Tomato Sauce'] },
  { id: 'sup_4', name: 'Green Grove Produce', contact: '+1-555-0177', email: 'organic@greengrove.com', ingredientsProvided: ['Fresh Forest Mushrooms'] },
  { id: 'sup_5', name: 'Equator Coffee Roasters', contact: '+1-555-0111', email: 'beans@equator.com', ingredientsProvided: ['Single-Origin Coffee Beans'] }
];

const INITIAL_EMPLOYEES: Employee[] = [
  { id: 'emp_1', name: 'Elena Rostova', role: 'Admin', attendanceStatus: 'Present', shiftStart: '08:00', shiftEnd: '17:00', salary: 6200, performanceScore: 4.9, leaveDays: [] },
  { id: 'emp_2', name: 'David Miller', role: 'Manager', attendanceStatus: 'Present', shiftStart: '10:00', shiftEnd: '20:00', salary: 4800, performanceScore: 4.7, leaveDays: ['2026-06-15'] },
  { id: 'emp_3', name: 'Carlos Diaz', role: 'Cashier', attendanceStatus: 'Present', shiftStart: '09:00', shiftEnd: '17:00', salary: 3200, performanceScore: 4.4, leaveDays: [] },
  { id: 'emp_4', name: 'Chef Marco Rossi', role: 'Chef', attendanceStatus: 'Present', shiftStart: '11:00', shiftEnd: '22:00', salary: 5500, performanceScore: 4.9, leaveDays: ['2026-06-20', '2026-06-21'] },
  { id: 'emp_5', name: 'Chef Kenji Sato', role: 'Chef', attendanceStatus: 'Present', shiftStart: '13:00', shiftEnd: '24:00', salary: 5200, performanceScore: 4.8, leaveDays: [] },
  { id: 'emp_6', name: 'Waiter Liam Vance', role: 'Waiter', attendanceStatus: 'Present', shiftStart: '11:00', shiftEnd: '20:00', salary: 2600, performanceScore: 4.5, leaveDays: [] },
  { id: 'emp_7', name: 'Waiter Sophia Chen', role: 'Waiter', attendanceStatus: 'On Leave', shiftStart: '12:00', shiftEnd: '21:00', salary: 2600, performanceScore: 4.6, leaveDays: ['2026-06-28', '2026-06-29', '2026-06-30'] }
];

const INITIAL_REVIEWS: FeedbackReview[] = [
  { id: 'rev_1', customerName: 'Amanda Hugg', rating: 5, comment: 'The Spicy Wagyu Burger is out of this world! Incredible juicy texture and perfectly balanced spice.', timestamp: '2026-06-28T19:40:00Z', loyaltyPoints: 20 },
  { id: 'rev_2', customerName: 'Robert Lang', rating: 4, comment: 'Gorgeous interior design and prompt table service. The Truffle Pizza crust is thin and crisp, though a bit heavy on oil.', timestamp: '2026-06-28T21:15:00Z', loyaltyPoints: 10 },
  { id: 'rev_3', customerName: 'Emily Stone', rating: 5, comment: 'Unparalleled dessert options. The deconstructed tiramisu is velvety, light, and paired beautifully with the espresso tonic.', timestamp: '2026-06-29T02:30:00Z', loyaltyPoints: 25 },
  { id: 'rev_4', customerName: 'Michael Corleone', rating: 3, comment: 'Food was excellent but the wait times during peak dinner hours are a bit long. They should automate queue management.', timestamp: '2026-06-29T03:10:00Z', loyaltyPoints: 15 }
];

const INITIAL_SETTINGS: RestaurantSettings = {
  restaurantName: 'RestaurantOS AI – Smart System',
  currency: '$',
  taxRate: 8.5,
  emailSender: 'billing@restaurantos.ai',
  smtpServer: 'smtp.restaurantos.ai',
  receiptHeader: 'WELCOME TO RESTAURANTOS AI 2.0\nSmart Dining & Gastronomical Intelligence\n--------------------------------------',
  receiptFooter: 'THANK YOU FOR VISITING US!\nEarn loyalty rewards on your next reservation.\nFollow us on Instagram @RestaurantOS.AI',
  lowStockThresholdPercent: 20
};

const INITIAL_BACKUPS: BackupRecord[] = [
  { id: 'bak_1', timestamp: '2026-06-27T03:00:00Z', filename: 'ros_backup_20260627.sql', size: '2.4 MB' },
  { id: 'bak_2', timestamp: '2026-06-28T03:00:00Z', filename: 'ros_backup_20260628.sql', size: '2.5 MB' }
];

const INITIAL_ACTIVE_ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    tableId: 1,
    type: 'Dine-In',
    items: [
      { menuItemId: 'dish_1', name: 'Truffle Mushroom Pizza', price: 18.99, quantity: 1 },
      { menuItemId: 'dish_6', name: 'Classic Espresso Tonic', price: 5.99, quantity: 1 }
    ],
    status: 'Preparing',
    subtotal: 24.98,
    tax: 2.12,
    discount: 0,
    total: 27.10,
    paymentMethod: null,
    paymentStatus: 'Pending',
    notes: 'Extra crispy pizza crust please.',
    timestamp: '2026-06-29T07:15:00-07:00',
    customerName: 'Jonathan Davis',
    loyaltyPointsEarned: 27,
    chefId: 'emp_4'
  },
  {
    id: 'ORD-1002',
    tableId: 4,
    type: 'Dine-In',
    items: [
      { menuItemId: 'dish_2', name: 'Spicy Wagyu Smash Burger', price: 16.49, quantity: 2 },
      { menuItemId: 'dish_4', name: 'Signature Saffron Biryani', price: 22.99, quantity: 1 },
      { menuItemId: 'dish_7', name: 'Deconstructed Tiramisu', price: 9.99, quantity: 1 }
    ],
    status: 'Pending',
    subtotal: 65.96,
    tax: 5.61,
    discount: 5.00,
    total: 66.57,
    paymentMethod: null,
    paymentStatus: 'Pending',
    notes: 'Biryani served with yogurt raita.',
    timestamp: '2026-06-29T07:45:00-07:00',
    customerName: 'William Vance',
    loyaltyPointsEarned: 66
  },
  {
    id: 'ORD-1003',
    tableId: null,
    type: 'Delivery',
    items: [
      { menuItemId: 'dish_3', name: 'Wild Mushroom Fettuccine', price: 16.99, quantity: 2 },
      { menuItemId: 'dish_8', name: 'Molten Chocolate Lava Fondant', price: 10.49, quantity: 2 }
    ],
    status: 'Ready',
    subtotal: 54.96,
    tax: 4.67,
    discount: 0,
    total: 59.63,
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    notes: 'Deliver to: Suite 405, Premium Heights Office.',
    timestamp: '2026-06-29T07:30:00-07:00',
    customerName: 'Claire Redfield',
    loyaltyPointsEarned: 59
  }
];

const generateHistoricalData = () => {
  const history: { date: string; revenue: number; expense: number; orders: number; guests: number; categories: Record<string, number> }[] = [];
  const start = new Date('2026-05-30');
  
  for (let i = 0; i < 30; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    const dayOfWeek = d.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6;
    
    let baseOrders = 35;
    if (isWeekend) baseOrders = 65;
    
    const variance = Math.floor(Math.random() * 12) - 6;
    const orders = baseOrders + variance;
    const averageOrderValue = 32 + (Math.random() * 8 - 4);
    const revenue = parseFloat((orders * averageOrderValue).toFixed(2));
    const expense = parseFloat((revenue * (0.55 + Math.random() * 0.1)).toFixed(2));
    const guests = Math.floor(orders * (1.8 + Math.random() * 0.5));
    
    const categories = {
      'Veg': Math.floor(orders * 0.35),
      'Non-Veg': Math.floor(orders * 0.40),
      'Beverages': Math.floor(orders * 0.55),
      'Desserts': Math.floor(orders * 0.25),
      'Special': Math.floor(orders * 0.15)
    };
    
    history.push({
      date: dateStr,
      revenue,
      expense,
      orders,
      guests,
      categories
    });
  }
  return history;
};

// ==========================================
// LOCAL STATE CONTROLLER
// ==========================================

const getStored = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  try {
    return JSON.parse(data);
  } catch {
    return defaultValue;
  }
};

const setStored = <T>(key: string, value: T) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// Initialize all collections locally
let menuItems = getStored('ros_menuItems', INITIAL_MENU_ITEMS);
// Automatically upgrade menu items list if using the old seed data
if (!menuItems || menuItems.length <= 10) {
  menuItems = INITIAL_MENU_ITEMS;
  localStorage.setItem('ros_menuItems', JSON.stringify(INITIAL_MENU_ITEMS));
}
let tables = getStored('ros_tables', INITIAL_TABLES);
let ingredients = getStored('ros_ingredients', INITIAL_INGREDIENTS);
let suppliers = getStored('ros_suppliers', INITIAL_SUPPLIERS);
let employees = getStored('ros_employees', INITIAL_EMPLOYEES);
let reviews = getStored('ros_reviews', INITIAL_REVIEWS);
let settings = getStored('ros_settings', INITIAL_SETTINGS);
let backups = getStored('ros_backups', INITIAL_BACKUPS);
let activeOrders = getStored('ros_activeOrders', INITIAL_ACTIVE_ORDERS);
const historicalData = generateHistoricalData(); // calculated procedurally

const sync = {
  menuItems: () => setStored('ros_menuItems', menuItems),
  tables: () => setStored('ros_tables', tables),
  ingredients: () => setStored('ros_ingredients', ingredients),
  employees: () => setStored('ros_employees', employees),
  reviews: () => setStored('ros_reviews', reviews),
  settings: () => setStored('ros_settings', settings),
  backups: () => setStored('ros_backups', backups),
  activeOrders: () => setStored('ros_activeOrders', activeOrders),
};

const getLowStockAlerts = () => {
  return ingredients.filter(i => i.currentStock <= i.minStock);
};

const getExpiryAlerts = () => {
  const today = new Date('2026-06-29');
  return ingredients.filter(i => {
    const exp = new Date(i.expiryDate);
    const diffTime = exp.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays >= 0;
  });
};

// ==========================================
// CLIENT FETCH INTERCEPTOR (GLOBAL BYPASS)
// ==========================================

export function setupClientMockApi() {
  const originalFetch = window.fetch;
  
  window.fetch = async function (input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
    const rawUrl = typeof input === 'string' ? input : (input instanceof URL ? input.href : input.url);
    const method = (init?.method || 'GET').toUpperCase();
    
    // We only intercept requests that contain '/api/'
    if (rawUrl.includes('/api/')) {
      // Parse query parameters
      const urlObj = new URL(rawUrl, window.location.origin);
      const pathname = urlObj.pathname;
      const searchParams = urlObj.searchParams;
      
      let reqBody: any = null;
      if (init?.body) {
        try {
          reqBody = JSON.parse(init.body.toString());
        } catch {
          // ignore parsing error for non-JSON or weird bodies
        }
      }
      
      // Simulate real delay to look beautiful and realistic
      await new Promise(resolve => setTimeout(resolve, 300));
      
      let resStatus = 200;
      let resData: any = null;
      
      try {
        // --- ROUTING ENGINE ---
        
        // 1. Auth Login
        if (pathname === '/api/auth/login' && method === 'POST') {
          const { username, password } = reqBody || {};
          const users: Record<string, { name: string; role: any }> = {
            'admin': { name: 'Elena Rostova', role: 'Admin' },
            'manager': { name: 'David Miller', role: 'Manager' },
            'cashier': { name: 'Carlos Diaz', role: 'Cashier' },
            'chef': { name: 'Chef Marco Rossi', role: 'Chef' },
            'waiter': { name: 'Liam Vance', role: 'Waiter' },
            'customer': { name: 'Guest Diner', role: 'Customer' }
          };
          
          const matchedUser = users[String(username).toLowerCase()];
          if (matchedUser && password === 'admin123') {
            resData = {
              success: true,
              user: {
                id: `usr_${username}`,
                username,
                name: matchedUser.name,
                role: matchedUser.role
              }
            };
          } else {
            resStatus = 401;
            resData = { success: false, message: 'Invalid credentials. Try: admin / admin123' };
          }
        }
        
        // 2. Global Search
        else if (pathname === '/api/search' && method === 'GET') {
          const query = (searchParams.get('q') || '').toLowerCase();
          if (!query) {
            resData = { menus: [], tables: [], ingredients: [], employees: [] };
          } else {
            resData = {
              menus: menuItems.filter(i => i.name.toLowerCase().includes(query) || i.description.toLowerCase().includes(query) || i.category.toLowerCase().includes(query)),
              tables: tables.filter(t => t.name.toLowerCase().includes(query) || (t.currentCustomerName && t.currentCustomerName.toLowerCase().includes(query))),
              ingredients: ingredients.filter(i => i.name.toLowerCase().includes(query) || i.supplierName.toLowerCase().includes(query)),
              employees: employees.filter(e => e.name.toLowerCase().includes(query) || e.role.toLowerCase().includes(query))
            };
          }
        }
        
        // 3. Menu CRUD
        else if (pathname === '/api/menu' && method === 'GET') {
          resData = menuItems;
        }
        else if (pathname === '/api/menu' && method === 'POST') {
          const newItem: MenuItem = {
            id: `dish_${Date.now()}`,
            ...reqBody
          };
          menuItems.push(newItem);
          sync.menuItems();
          resData = { success: true, item: newItem };
        }
        else if (pathname.startsWith('/api/menu/') && method === 'PUT') {
          const id = pathname.split('/').pop();
          const idx = menuItems.findIndex(m => m.id === id);
          if (idx !== -1) {
            menuItems[idx] = { ...menuItems[idx], ...reqBody };
            sync.menuItems();
            resData = { success: true, item: menuItems[idx] };
          } else {
            resStatus = 404;
            resData = { success: false, message: 'Item not found' };
          }
        }
        else if (pathname.startsWith('/api/menu/') && method === 'DELETE') {
          const id = pathname.split('/').pop();
          menuItems = menuItems.filter(m => m.id !== id);
          sync.menuItems();
          resData = { success: true };
        }
        
        // 4. Tables CRUD
        else if (pathname === '/api/tables' && method === 'GET') {
          resData = tables;
        }
        else if (pathname.startsWith('/api/tables/') && method === 'PUT') {
          const id = parseInt(pathname.split('/').pop() || '0');
          const idx = tables.findIndex(t => t.id === id);
          if (idx !== -1) {
            tables[idx] = { ...tables[idx], ...reqBody };
            sync.tables();
            resData = { success: true, table: tables[idx] };
          } else {
            resStatus = 404;
            resData = { success: false, message: 'Table not found' };
          }
        }
        else if (pathname === '/api/tables/merge' && method === 'POST') {
          const { tableId1, tableId2 } = reqBody || {};
          const t1 = tables.find(t => t.id === tableId1);
          const t2 = tables.find(t => t.id === tableId2);
          if (t1 && t2) {
            t1.mergedWith = tableId2;
            t2.mergedWith = tableId1;
            t1.status = 'Occupied';
            t2.status = 'Occupied';
            sync.tables();
            resData = { success: true, message: `Tables ${tableId1} and ${tableId2} successfully merged.` };
          } else {
            resStatus = 400;
            resData = { success: false, message: 'Invalid table IDs' };
          }
        }
        
        // 5. Orders CRUD
        else if (pathname === '/api/orders' && method === 'GET') {
          resData = activeOrders;
        }
        else if (pathname === '/api/orders' && method === 'POST') {
          const newOrder: Order = {
            id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
            timestamp: new Date().toISOString(),
            status: 'Pending',
            loyaltyPointsEarned: Math.floor(reqBody?.total || 0),
            ...reqBody
          };
          
          // Deduct ingredients stock
          newOrder.items.forEach(orderItem => {
            const dish = menuItems.find(m => m.id === orderItem.menuItemId);
            if (dish && dish.ingredients) {
              dish.ingredients.forEach(reqIng => {
                const ing = ingredients.find(i => i.id === reqIng.ingredientId);
                if (ing) {
                  ing.currentStock = parseFloat((ing.currentStock - (reqIng.quantityNeeded * orderItem.quantity)).toFixed(3));
                  if (ing.currentStock < 0) ing.currentStock = 0;
                }
              });
            }
          });
          sync.ingredients();
          
          // Update table status to Occupied
          if (newOrder.tableId) {
            const tbl = tables.find(t => t.id === newOrder.tableId);
            if (tbl) {
              tbl.status = 'Occupied';
              tbl.currentCustomerName = newOrder.customerName || 'Walk-in Guest';
              sync.tables();
            }
          }
          
          activeOrders.push(newOrder);
          sync.activeOrders();
          resData = { success: true, order: newOrder };
        }
        else if (pathname.startsWith('/api/orders/') && method === 'PUT') {
          const id = pathname.split('/').pop();
          const idx = activeOrders.findIndex(o => o.id === id);
          if (idx !== -1) {
            const oldOrder = activeOrders[idx];
            const updatedOrder = { ...oldOrder, ...reqBody };
            
            // Free up table if served or paid
            if ((updatedOrder.status === 'Served' || updatedOrder.paymentStatus === 'Paid') && updatedOrder.tableId) {
              const tbl = tables.find(t => t.id === updatedOrder.tableId);
              if (tbl) {
                tbl.status = 'Available';
                delete tbl.currentCustomerName;
                sync.tables();
              }
            }
            
            activeOrders[idx] = updatedOrder;
            sync.activeOrders();
            resData = { success: true, order: updatedOrder };
          } else {
            resStatus = 404;
            resData = { success: false, message: 'Order not found' };
          }
        }
        
        // 6. Inventory CRUD
        else if (pathname === '/api/inventory' && method === 'GET') {
          resData = {
            ingredients,
            suppliers,
            lowStock: getLowStockAlerts(),
            expiringSoon: getExpiryAlerts()
          };
        }
        else if (pathname.startsWith('/api/inventory/') && method === 'PUT') {
          const id = pathname.split('/').pop();
          const idx = ingredients.findIndex(i => i.id === id);
          if (idx !== -1) {
            ingredients[idx] = { ...ingredients[idx], ...reqBody };
            sync.ingredients();
            resData = { success: true, ingredient: ingredients[idx] };
          } else {
            resStatus = 404;
            resData = { success: false, message: 'Ingredient not found' };
          }
        }
        else if (pathname === '/api/inventory/purchase' && method === 'POST') {
          const { ingredientId, quantity } = reqBody || {};
          const ing = ingredients.find(i => i.id === ingredientId);
          if (ing) {
            ing.currentStock += parseFloat(quantity || 0);
            sync.ingredients();
            resData = { success: true, ingredient: ing };
          } else {
            resStatus = 404;
            resData = { success: false, message: 'Ingredient not found' };
          }
        }
        
        // 7. Employees CRUD
        else if (pathname === '/api/employees' && method === 'GET') {
          resData = employees;
        }
        else if (pathname.startsWith('/api/employees/') && method === 'PUT') {
          const id = pathname.split('/').pop();
          const idx = employees.findIndex(e => e.id === id);
          if (idx !== -1) {
            employees[idx] = { ...employees[idx], ...reqBody };
            sync.employees();
            resData = { success: true, employee: employees[idx] };
          } else {
            resStatus = 404;
            resData = { success: false, message: 'Employee not found' };
          }
        }
        
        // 8. Feedback CRUD
        else if (pathname === '/api/feedback' && method === 'GET') {
          resData = reviews;
        }
        else if (pathname === '/api/feedback' && method === 'POST') {
          const newReview: FeedbackReview = {
            id: `rev_${Date.now()}`,
            timestamp: new Date().toISOString(),
            loyaltyPoints: (reqBody?.rating || 5) * 5,
            ...reqBody
          };
          reviews.unshift(newReview);
          sync.reviews();
          resData = { success: true, review: newReview };
        }
        
        // 9. Backups System
        else if (pathname === '/api/backup' && method === 'GET') {
          resData = backups;
        }
        else if (pathname === '/api/settings/backup' && method === 'POST') {
          const newBackup: BackupRecord = {
            id: `bak_${Date.now()}`,
            timestamp: new Date().toISOString(),
            filename: `ros_backup_${new Date().toISOString().slice(0,10).replace(/-/g, '')}_${Math.floor(Math.random()*1000)}.sql`,
            size: `${(2.2 + Math.random()).toFixed(1)} MB`
          };
          backups.unshift(newBackup);
          sync.backups();
          resData = { success: true, backup: newBackup };
        }
        else if (pathname.startsWith('/api/settings/restore/') && method === 'POST') {
          resData = { success: true, message: 'Backup successfully restored.' };
        }
        
        // 10. Settings CRUD
        else if (pathname === '/api/settings' && method === 'GET') {
          resData = settings;
        }
        else if (pathname === '/api/settings' && method === 'POST') {
          settings = { ...settings, ...reqBody };
          sync.settings();
          resData = { success: true, settings };
        }
        
        // 11. AI Business Insights
        else if (pathname === '/api/analytics/ai-insights' && method === 'POST') {
          resData = [
            {
              title: "Weekend Biryani Demand Surge",
              recommendation: "Weekend Biryani sales are expected to increase by 32% based on booking velocity. Ensure ingredients like long grain basmati rice and saffron are restocked.",
              category: "Sales",
              impact: "High"
            },
            {
              title: "Wagyu Stock Depletion Alert",
              recommendation: "A5 Grade Wagyu Beef is currently below min stock threshold (7.2 kg remaining). Order 5 kg from Apex Premium Meats immediately to prevent menu item unavailability.",
              category: "Stock",
              impact: "High"
            },
            {
              title: "Fresh Cream Expiry Minimization",
              recommendation: "Organic Fresh Cream is expiring in 6 days. Promote dessert items like Deconstructed Tiramisu and Molten Lava Fondant to boost cream utilization and reduce food waste by 18%.",
              category: "Menu",
              impact: "Medium"
            },
            {
              title: "Dinner Peak Staff Allocation",
              recommendation: "Saturday between 7 PM and 10 PM is predicted to be the busiest rush hour with over 95% table occupancy. Reallocate Chef assignment and waiter shifts accordingly.",
              category: "Operation",
              impact: "Medium"
            }
          ];
        }
        
        // 12. Complete Analytics Engine
        else if (pathname === '/api/analytics' && method === 'GET') {
          const completedOrderCount = activeOrders.filter(o => o.status === 'Served' || o.paymentStatus === 'Paid').length;
          const todaySales = activeOrders
            .filter(o => o.paymentStatus === 'Paid')
            .reduce((sum, o) => sum + o.total, 0);

          const historicalTotalSales = historicalData.reduce((sum, day) => sum + day.revenue, 0);
          const totalExpenses = historicalData.reduce((sum, day) => sum + day.expense, 0);
          const netProfit = historicalTotalSales - totalExpenses;

          // tomorrow demand predictions
          const tomorrowDemandPredictions = menuItems.map(item => {
            const baseDemand = item.category === 'Veg' ? 12 : 18;
            const popularityFactor = item.isFavorite ? 1.4 : 0.9;
            const forecastedQty = Math.round((baseDemand * popularityFactor) + (Math.random() * 5 - 2));
            return {
              itemId: item.id,
              name: item.name,
              predictedQty: Math.max(1, forecastedQty),
              confidence: parseFloat((85 + Math.random() * 10).toFixed(1))
            };
          });

          // linear regression revenue projection
          const n = historicalData.length;
          let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
          historicalData.forEach((d, idx) => {
            sumX += idx;
            sumY += d.revenue;
            sumXY += idx * d.revenue;
            sumXX += idx * idx;
          });
          const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
          const intercept = (sumY - slope * sumX) / n;

          const weeklyForecast = [];
          for (let i = 0; i < 7; i++) {
            const projectedIdx = n + i;
            const projectedRev = Math.max(800, parseFloat((slope * projectedIdx + intercept + (Math.random() * 100 - 50)).toFixed(2)));
            weeklyForecast.push({
              day: `Day +${i + 1}`,
              revenue: projectedRev
            });
          }

          const rushHourData = [
            { hour: '11:00', loadPercent: 15 },
            { hour: '12:00', loadPercent: 45 },
            { hour: '13:00', loadPercent: 75 },
            { hour: '14:00', loadPercent: 40 },
            { hour: '15:00', loadPercent: 20 },
            { hour: '16:00', loadPercent: 15 },
            { hour: '17:00', loadPercent: 30 },
            { hour: '18:00', loadPercent: 60 },
            { hour: '19:00', loadPercent: 90 },
            { hour: '20:00', loadPercent: 95 },
            { hour: '21:00', loadPercent: 80 },
            { hour: '22:00', loadPercent: 50 },
            { hour: '23:00', loadPercent: 25 }
          ];

          const foodWastePredictions = ingredients.map(ing => {
            const avgDailyUsage = ing.id === 'ing_1' ? 12 : ing.id === 'ing_2' ? 6 : ing.id === 'ing_6' ? 1.5 : ing.id === 'ing_5' ? 2 : 0.8;
            const daysToExpiry = ing.id === 'ing_6' ? 2 : ing.id === 'ing_7' ? 4 : ing.id === 'ing_4' ? 5 : 20;
            const potentialWasteQty = Math.max(0, parseFloat((ing.currentStock - (avgDailyUsage * daysToExpiry)).toFixed(2)));
            const wasteRiskPercent = daysToExpiry <= 5 ? (potentialWasteQty > 0 ? 80 : 35) : 5;
            return {
              ingredientId: ing.id,
              name: ing.name,
              currentStock: ing.currentStock,
              unit: ing.unit,
              potentialWasteQty,
              daysToExpiry,
              wasteRiskPercent
            };
          }).filter(p => p.wasteRiskPercent > 10);

          const customerSegments = [
            { segment: 'VIP', count: 48, avgCheck: 85.50, description: 'Frequent diners with high spending volume. Promoted with exclusive wine offers.' },
            { segment: 'Regulars', count: 184, avgCheck: 42.10, description: 'Steady local customers. Main audience for seasonal standard menus.' },
            { segment: 'Premium Occasionals', count: 35, avgCheck: 110.00, description: 'Dinners on birthdays, events, steaks, premium items. Promoted with private dining.' },
            { segment: 'Inactive / Churn Risk', count: 62, avgCheck: 34.00, description: 'No table bookings in 3 weeks. Targeted for direct discount coupons.' }
          ];

          resData = {
            metrics: {
              todaySales: todaySales || 248.50,
              todayOrders: activeOrders.length + 18,
              historicalSales: historicalTotalSales,
              profit: netProfit,
              expenses: totalExpenses,
              activeTables: tables.filter(t => t.status === 'Occupied').length,
              reservedTables: tables.filter(t => t.status === 'Reserved').length,
              lowStockCount: getLowStockAlerts().length,
              expiringSoonCount: getExpiryAlerts().length
            },
            historicalData,
            predictions: {
              tomorrowDemand: tomorrowDemandPredictions,
              weeklyRevenueForecast: weeklyForecast,
              rushHours: rushHourData,
              foodWasteRisk: foodWastePredictions,
              customerSegments
            }
          };
        }
        
        // 13. PDF/Excel downloads
        else if (pathname.startsWith('/api/export/invoice/')) {
          const orderId = pathname.split('/').pop();
          const order = activeOrders.find(o => o.id === orderId);
          if (!order) {
            resStatus = 404;
            resData = 'Order not found';
          } else {
            const textContent = `
============================================================
           RESTAURANTOS AI - INVOICE RECEIPT
============================================================
Restaurant Name: ${settings.restaurantName}
Order Reference: ${order.id}
Timestamp: ${new Date(order.timestamp).toLocaleString()}
Customer Name: ${order.customerName}
Dining Type: ${order.type}
Table Reference: ${order.tableId ? 'Table ' + order.tableId : 'N/A'}
------------------------------------------------------------
ITEMS ORDERED:
${order.items.map(item => `${item.name.padEnd(30)} x${item.quantity.toString().padEnd(4)} ${settings.currency}${(item.price * item.quantity).toFixed(2)}`).join('\n')}
------------------------------------------------------------
Subtotal:              ${settings.currency}${order.subtotal.toFixed(2)}
Taxes & GST (${settings.taxRate}%):   ${settings.currency}${order.tax.toFixed(2)}
Discount Applied:      ${settings.currency}${order.discount.toFixed(2)}
------------------------------------------------------------
TOTAL BILL:            ${settings.currency}${order.total.toFixed(2)}
Payment Method:        ${order.paymentMethod || 'Pending'}
Payment Status:        ${order.paymentStatus}
Loyalty Points Earned: ${order.loyaltyPointsEarned} pts
------------------------------------------------------------
${settings.receiptFooter.replace(/\n/g, '\n')}
============================================================
`;
            return new Response(textContent, {
              status: 200,
              headers: {
                'Content-Type': 'text/plain',
                'Content-Disposition': `attachment; filename=invoice_${orderId}.txt`
              }
            });
          }
        }
        else if (pathname.startsWith('/api/export/report/')) {
          const reportType = pathname.split('/').pop();
          let csv = `RestaurantOS AI - ${String(reportType).toUpperCase()} REPORT\nGenerated: ${new Date().toLocaleString()}\n\n`;
          
          if (reportType === 'sales') {
            csv += `Date,Total Orders,Daily Sales,Daily Profit,Guests\n`;
            historicalData.forEach(d => {
              csv += `${d.date},${d.orders},${settings.currency}${d.revenue},${settings.currency}${(d.revenue - d.expense).toFixed(2)},${d.guests}\n`;
            });
          } else if (reportType === 'inventory') {
            csv += `Ingredient Name,Current Stock,Min Stock,Unit,Supplier,Price per Unit\n`;
            ingredients.forEach(i => {
              csv += `"${i.name}",${i.currentStock},${i.minStock},${i.unit},"${i.supplierName}",${settings.currency}${i.pricePerUnit.toFixed(2)}\n`;
            });
          } else if (reportType === 'employees') {
            csv += `Employee Name,Role,Attendance,Shift,Monthly Salary,Performance Score\n`;
            employees.forEach(e => {
              csv += `"${e.name}",${e.role},${e.attendanceStatus},"${e.shiftStart}-${e.shiftEnd}",${settings.currency}${e.salary},${e.performanceScore}/5\n`;
            });
          } else {
            csv += `Placeholder log metrics data export.\n`;
          }
          
          return new Response(csv, {
            status: 200,
            headers: {
              'Content-Type': 'text/csv',
              'Content-Disposition': `attachment; filename=report_${reportType}.csv`
            }
          });
        }
        
        // Route not matched
        else {
          resStatus = 404;
          resData = { success: false, message: `Route ${pathname} not found in Mock API` };
        }
        
      } catch (err: any) {
        resStatus = 500;
        resData = { success: false, message: err?.message || 'Internal mock API error' };
      }
      
      return new Response(JSON.stringify(resData), {
        status: resStatus,
        headers: {
          'Content-Type': 'application/json'
        }
      });
    }
    
    // Otherwise route to the actual fetch
    return originalFetch(input, init);
  };
}
