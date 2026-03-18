export const MENU = {
  chicken: {
    label: 'Chicken',
    emoji: '🍗',
    colorVar: '--color-chicken',
    activeColorVar: '--color-chicken-active',
    items: [
      { name: 'Fried Chicken', price: 75, desc: 'Crispy golden fried chicken' },
      { name: 'Grilled Chicken', price: 85, desc: 'Chargrilled with herbs & spices' },
      { name: 'Chicken Strips', price: 70, desc: 'Tender strips with dipping sauce' },
      { name: 'Spicy Wings (6 pcs)', price: 95, desc: 'Buffalo-glazed hot wings' },
    ],
  },
  burgers: {
    label: 'Burgers',
    emoji: '🍔',
    colorVar: '--color-burgers',
    activeColorVar: '--color-burgers-active',
    items: [
      { name: 'Classic Burger', price: 89, desc: 'Beef patty, lettuce, tomato, pickles' },
      { name: 'Cheeseburger', price: 99, desc: 'Double cheese melt on a beef patty' },
      { name: 'Crispy Chicken Burger', price: 95, desc: 'Fried chicken fillet, coleslaw' },
      { name: 'Mushroom Swiss Burger', price: 109, desc: 'Swiss cheese & sautéed mushrooms' },
    ],
  },
  pasta: {
    label: 'Pasta',
    emoji: '🍝',
    colorVar: '--color-pasta',
    activeColorVar: '--color-pasta-active',
    items: [
      { name: 'Spaghetti Bolognese', price: 50, desc: 'Classic meat sauce, Parmesan' },
      { name: 'Pesto Pasta', price: 60, desc: 'Fresh basil pesto, cherry tomatoes' },
      { name: 'Carbonara', price: 65, desc: 'Creamy egg sauce, crispy bacon' },
      { name: 'Arrabiata', price: 55, desc: 'Spicy tomato garlic sauce' },
    ],
  },
  pizza: {
    label: 'Pizza',
    emoji: '🍕',
    colorVar: '--color-pizza',
    activeColorVar: '--color-pizza-active',
    items: [
      { name: 'Margherita', price: 120, desc: 'Tomato, mozzarella, fresh basil' },
      { name: 'Pepperoni', price: 140, desc: 'Loaded with spicy pepperoni' },
      { name: 'BBQ Chicken Pizza', price: 150, desc: 'Smoky BBQ sauce, grilled chicken' },
      { name: 'Four Cheese', price: 145, desc: 'Mozzarella, cheddar, gouda, parmesan' },
    ],
  },
  sides: {
    label: 'Sides',
    emoji: '🍟',
    colorVar: '--color-sides',
    activeColorVar: '--color-sides-active',
    items: [
      { name: 'French Fries', price: 30, desc: 'Crispy salted fries' },
      { name: 'Onion Rings', price: 35, desc: 'Beer-battered onion rings' },
      { name: 'Coleslaw', price: 25, desc: 'Creamy cabbage & carrot slaw' },
      { name: 'Garlic Bread', price: 30, desc: 'Toasted with garlic butter' },
      { name: 'Loaded Nachos', price: 55, desc: 'Cheese sauce, jalapeños, salsa' },
    ],
  },
  desserts: {
    label: 'Desserts',
    emoji: '🍰',
    colorVar: '--color-desserts',
    activeColorVar: '--color-desserts-active',
    items: [
      { name: 'Chocolate Lava Cake', price: 65, desc: 'Warm with vanilla ice cream' },
      { name: 'Mango Graham Float', price: 55, desc: 'Layered mango cream dessert' },
      { name: 'Leche Flan', price: 45, desc: 'Classic Filipino caramel custard' },
      { name: 'Ice Cream Sundae', price: 50, desc: 'Choice of chocolate or vanilla' },
    ],
  },
  drinks: {
    label: 'Drinks',
    emoji: '🥤',
    colorVar: '--color-drinks',
    activeColorVar: '--color-drinks-active',
    items: [
      { name: 'Iced Tea', price: 30, desc: 'Sweetened with lemon' },
      { name: 'Coffee', price: 40, desc: 'Freshly brewed Arabica' },
      { name: 'Mango Shake', price: 55, desc: 'Fresh blended Philippine mangoes' },
      { name: 'Strawberry Lemonade', price: 50, desc: 'Chilled & refreshing' },
      { name: 'Buko Pandan', price: 45, desc: 'Coconut & pandan gelatin drink' },
    ],
  },
};

export const CATEGORIES = Object.keys(MENU);

