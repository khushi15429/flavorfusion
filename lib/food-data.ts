export interface FoodItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  popular?: boolean
}

export const categories = [
  { id: "all", name: "All", icon: "🍽️" },
  { id: "pizza", name: "Pizza", icon: "🍕" },
  { id: "burger", name: "Burgers", icon: "🍔" },
  { id: "pasta", name: "Pasta", icon: "🍝" },
  { id: "sushi", name: "Sushi", icon: "🍣" },
  { id: "dessert", name: "Desserts", icon: "🍰" },
  { id: "drinks", name: "Drinks", icon: "🥤" },
]

export const foodItems: FoodItem[] = [
  // Pizza
  {
    id: "pizza-1",
    name: "Margherita Pizza",
    description: "Fresh tomatoes, mozzarella cheese, basil, and olive oil on a crispy crust",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop",
    category: "pizza",
    popular: true,
  },
  {
    id: "pizza-2",
    name: "Pepperoni Pizza",
    description: "Classic pepperoni with melted mozzarella and tangy tomato sauce",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop",
    category: "pizza",
    popular: true,
  },
  {
    id: "pizza-3",
    name: "BBQ Chicken Pizza",
    description: "Grilled chicken, BBQ sauce, red onions, and cilantro",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop",
    category: "pizza",
  },
  {
    id: "pizza-4",
    name: "Vegetarian Supreme",
    description: "Bell peppers, mushrooms, olives, onions, and tomatoes",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    category: "pizza",
  },

  // Burgers
  {
    id: "burger-1",
    name: "Classic Cheeseburger",
    description: "Juicy beef patty with cheddar, lettuce, tomato, and special sauce",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    category: "burger",
    popular: true,
  },
  {
    id: "burger-2",
    name: "Bacon Deluxe Burger",
    description: "Double beef patty with crispy bacon, cheese, and caramelized onions",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop",
    category: "burger",
  },
  {
    id: "burger-3",
    name: "Mushroom Swiss Burger",
    description: "Grilled mushrooms, Swiss cheese, and garlic aioli",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&h=300&fit=crop",
    category: "burger",
  },
  {
    id: "burger-4",
    name: "Veggie Burger",
    description: "Plant-based patty with avocado, sprouts, and chipotle mayo",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop",
    category: "burger",
  },

  // Pasta
  {
    id: "pasta-1",
    name: "Spaghetti Carbonara",
    description: "Creamy sauce with pancetta, parmesan, and black pepper",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop",
    category: "pasta",
    popular: true,
  },
  {
    id: "pasta-2",
    name: "Fettuccine Alfredo",
    description: "Rich and creamy alfredo sauce with garlic bread",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=300&fit=crop",
    category: "pasta",
  },
  {
    id: "pasta-3",
    name: "Penne Arrabbiata",
    description: "Spicy tomato sauce with garlic and fresh herbs",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop",
    category: "pasta",
  },
  {
    id: "pasta-4",
    name: "Lasagna",
    description: "Layers of pasta, meat sauce, and three cheeses",
    price: 17.99,
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop",
    category: "pasta",
  },

  // Sushi
  {
    id: "sushi-1",
    name: "California Roll",
    description: "Crab, avocado, and cucumber with sesame seeds",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop",
    category: "sushi",
    popular: true,
  },
  {
    id: "sushi-2",
    name: "Salmon Nigiri",
    description: "Fresh salmon slices on pressed sushi rice",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&h=300&fit=crop",
    category: "sushi",
  },
  {
    id: "sushi-3",
    name: "Dragon Roll",
    description: "Eel and cucumber topped with avocado and eel sauce",
    price: 18.99,
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop",
    category: "sushi",
  },
  {
    id: "sushi-4",
    name: "Sashimi Platter",
    description: "Assorted fresh fish slices with wasabi and ginger",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&h=300&fit=crop",
    category: "sushi",
  },

  // Desserts
  {
    id: "dessert-1",
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a molten center and vanilla ice cream",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop",
    category: "dessert",
    popular: true,
  },
  {
    id: "dessert-2",
    name: "New York Cheesecake",
    description: "Creamy cheesecake with graham cracker crust and berry compote",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop",
    category: "dessert",
  },
  {
    id: "dessert-3",
    name: "Tiramisu",
    description: "Italian classic with espresso-soaked ladyfingers and mascarpone",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
    category: "dessert",
  },
  {
    id: "dessert-4",
    name: "Ice Cream Sundae",
    description: "Three scoops with chocolate sauce, whipped cream, and cherry",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop",
    category: "dessert",
  },

  // Drinks
  {
    id: "drink-1",
    name: "Fresh Lemonade",
    description: "Freshly squeezed lemons with a hint of mint",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop",
    category: "drinks",
  },
  {
    id: "drink-2",
    name: "Mango Smoothie",
    description: "Tropical mango blended with yogurt and honey",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&h=300&fit=crop",
    category: "drinks",
  },
  {
    id: "drink-3",
    name: "Iced Coffee",
    description: "Cold brew coffee with your choice of milk",
    price: 4.49,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop",
    category: "drinks",
  },
  {
    id: "drink-4",
    name: "Berry Blast Smoothie",
    description: "Mixed berries with banana and almond milk",
    price: 6.49,
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop",
    category: "drinks",
  },
]
