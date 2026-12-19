/**
 * Sprout & Brew Café — Menu Data
 * ---------------------------------------------------------
 * Edit prices, names, availability (`available: false`),
 * or add new items right here. No coding skills required!
 */

const CAFE_INFO = {
  name: "Sprout & Brew Café",
  shortName: "Sprout & Brew",
  tagline: "Make It Yours · Choose your perfect brew",
  orderNote: "Browse our menu below & place your order at the counter.",
  currency: "₹",
  credit: "© Tanmay & Swarnakhi",
  specialNote: "Ask at the counter to add an ice cream scoop to any Cold Coffee or Shake!",
};

const MENU_CATEGORIES = [
  {
    id: "specials",
    name: "House Specials",
    subtitle: "Sprout & Brew's favourites",
    icon: "star",
    items: [
      { name: "Fish Fry", price: 80, type: "non-veg", badge: "Special", available: true },
      { name: "Fish Finger (6 pc.)", price: 120, type: "non-veg", badge: "Bestseller", available: true },
      { name: "Crispy Chicken (4 pc.)", price: 70, type: "non-veg", available: true },
      { name: "Chicken Pakora", price: 130, type: "non-veg", badge: "Popular", available: true },
      { name: "Chicken Spring Roll", price: 110, type: "non-veg", available: true },
      { name: "Chicken Burger", price: 80, type: "non-veg", available: true },
      { name: "Veg Burger", price: 60, type: "veg", available: true },
      { name: "Chicken Cutlet", price: 60, type: "non-veg", available: true },
      { name: "Veg Cutlet", price: 50, type: "veg", available: true },
    ],
  },
  {
    id: "tea-coffee",
    name: "Tea & Coffee",
    subtitle: "Hot brews & iced favourites",
    icon: "coffee",
    items: [
      { name: "Milk Tea", variants: [{ label: "Small", price: 20 }, { label: "Large", price: 40 }], type: "veg", available: true },
      { name: "Black Tea", variants: [{ label: "Small", price: 20 }, { label: "Large", price: 40 }], type: "veg", available: true },
      { name: "Green Tea", variants: [{ label: "Small", price: 20 }, { label: "Large", price: 40 }], type: "veg", available: true },
      { name: "Milk Coffee", variants: [{ label: "Small", price: 30 }, { label: "Large", price: 60 }], type: "veg", available: true },
      { name: "Black Coffee", variants: [{ label: "Small", price: 30 }, { label: "Large", price: 60 }], type: "veg", available: true },
      { name: "Cold Coffee", price: 60, type: "veg", badge: "Bestseller", available: true },
      { name: "Premium Cold Coffee", price: 110, type: "veg", badge: "Signature", available: true },
      { name: "Hazelnut Iced Coffee", price: 80, type: "veg", available: true },
    ],
  },
  {
    id: "light-bites",
    name: "Light Bites",
    subtitle: "Quick & tasty snacks",
    icon: "fries",
    items: [
      { name: "French Fries", price: 60, type: "veg", available: true },
      { name: "Peri Peri French Fries", price: 70, type: "veg", badge: "Popular", available: true },
      { name: "Grilled Cheese Corn Sandwich", price: 60, type: "veg", available: true },
      { name: "Grilled Cheese Chicken Sandwich", price: 70, type: "non-veg", available: true },
      { name: "Bread Butter Toast", price: 40, type: "veg", available: true },
      { name: "Veg Hakka Noodles", price: 50, type: "veg", available: true },
      { name: "Egg Hakka Noodles", price: 60, type: "non-veg", available: true },
      { name: "Egg Chicken Hakka Noodles", price: 80, type: "non-veg", badge: "Popular", available: true },
      { name: "Plain Maggi", price: 40, type: "veg", available: true },
      { name: "Masala Tadka Maggi", price: 60, type: "veg", badge: "Bestseller", available: true },
    ],
  },
  {
    id: "shakes",
    name: "Shakes",
    subtitle: "Thick & creamy blends",
    icon: "shake",
    addon: {
      title: "Add an Ice Cream Scoop",
      description: "Upgrade any Cold Coffee or Shake with your choice of flavour:",
      flavours: ["Vanilla", "Chocolate", "Strawberry", "Butterscotch", "Oreo"],
    },
    items: [
      { name: "Oreo Shake", price: 100, type: "veg", badge: "Bestseller", available: true },
      { name: "Strawberry Shake", price: 90, type: "veg", available: true },
      { name: "Chocolate Shake", price: 80, type: "veg", available: true },
      { name: "Vanilla Shake", price: 70, type: "veg", available: true },
    ],
  },
  {
    id: "combos",
    name: "Combos",
    subtitle: "Value meals made to share",
    icon: "combo",
    items: [
      { name: "Fish and Chips", price: 150, type: "non-veg", badge: "Value Pick", available: true },
      {
        name: "Burger + Fries + Dip",
        variants: [{ label: "Veg", price: 100 }, { label: "Chicken", price: 120 }],
        type: "both",
        badge: "Combo Deal",
        available: true,
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks & Coolers",
    subtitle: "Refresh yourself",
    icon: "drink",
    items: [
      { name: "Masala Coke", price: 50, type: "veg", available: true },
      { name: "Blue Lagoon", price: 80, type: "veg", badge: "Refreshing", available: true },
      { name: "Virgin Mojito", price: 70, type: "veg", badge: "Popular", available: true },
      { name: "Mango Spice", price: 70, type: "veg", available: true },
      { name: "Peach Iced Tea", price: 80, type: "veg", available: true },
      { name: "Lassi", price: 60, type: "veg", available: true },
      { name: "Coke", price: 30, type: "veg", available: true },
      { name: "Sprite", price: 30, type: "veg", available: true },
      { name: "Drinking Water", variants: [{ label: "½ Litre", price: 10 }, { label: "1 Litre", price: 20 }], type: "veg", available: true },
    ],
  },
  {
    id: "ice-creams",
    name: "Ice Creams",
    subtitle: "Cool sweet scoops",
    icon: "icecream",
    items: [
      { name: "Vanilla", price: 50, type: "veg", available: true },
      { name: "Chocolate", price: 60, type: "veg", available: true },
      { name: "Butterscotch", price: 60, type: "veg", available: true },
      { name: "Kesar Pista", price: 70, type: "veg", badge: "Popular", available: true },
      { name: "Black Currant", price: 70, type: "veg", available: true },
      { name: "Oreo", price: 80, type: "veg", badge: "Bestseller", available: true },
      { name: "Tutti Frutti", price: 60, type: "veg", available: true },
    ],
  },
  {
    id: "dips",
    name: "Add-on Dips",
    subtitle: "Extra flavour on the side",
    icon: "dip",
    items: [
      { name: "Mayonnaise", price: 10, type: "veg", available: true },
      { name: "Tandoori Mayonnaise", price: 15, type: "veg", badge: "Tasty", available: true },
      { name: "Green Chutney", price: 10, type: "veg", available: true },
    ],
  },
];
