export interface KitIngredient {
    name: string;
    image: string;
    weight: string;
    price: number;
}

export interface KitProduct {
    id: string;
    title: string;
    brand: string;
    weight: string;
    price: number;
    image: string;
    category: string;
    description?: string;
    time?: string;
    calories?: string;
    ingredients?: KitIngredient[];
    steps?: string[];
    videoUrl?: string;
}

export interface KitCategory {
    id: string;
    label: string;
    icon: string; // lucide icon name
}

export interface CuisineData {
    label: string;
    categories: KitCategory[];
    products: KitProduct[];
}

export const kitsData: Record<string, CuisineData> = {
    indian: {
        label: "Indian",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "curries", label: "Curries", icon: "Flame" },
            { id: "rice", label: "Rice & Biryani", icon: "Bowl" },
            { id: "breads", label: "Breads", icon: "Cookie" },
            { id: "starters", label: "Starters", icon: "Zap" },
            { id: "desserts", label: "Desserts", icon: "Candy" },
        ],
        products: [
            {
                id: "tikka-masala-kit",
                title: "Chicken Tikka Masala Kit",
                brand: "AnyFeast Chef",
                weight: "Net Wt: 850g",
                price: 399,
                image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80",
                category: "curries",
                description: "The world's favorite Indian curry, made easy. Our kit includes pre-marinated chicken, our secret spice blend, and rich cashew-tomato gravy base.",
                time: "35 mins",
                calories: "450 kcal",
                ingredients: [
                    { name: "Marinated Chicken", image: "https://images.unsplash.com/photo-1587593810167-a6492031e5e6?w=100&q=80", weight: "500g", price: 250 },
                    { name: "Tikka Masala Paste", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=100&q=80", weight: "150g", price: 89 },
                    { name: "Fresh Cream", image: "https://images.unsplash.com/photo-1628268994965-44064547047d?w=100&q=80", weight: "100ml", price: 40 },
                    { name: "Spice Mix", image: "https://images.unsplash.com/photo-1556040220-4221d2d54d09?w=100&q=80", weight: "50g", price: 20 },
                ],
                steps: [
                    "Saute the marinated chicken in 1 tbsp oil/butter for 5-7 mins until browned.",
                    "Add the Tikka Masala Paste and cook for 2 mins until fragrant.",
                    "Pour in 1/2 cup water and simmer for 10 mins until chicken is cooked.",
                    "Stir in Fresh Cream and the Spice Mix. Simmer for 2 more mins.",
                    "Garnish with coriander and serve hot with naan or rice."
                ],
                videoUrl: "https://www.youtube.com/watch?v=placeholder"
            },
            {
                id: "butter-chicken-kit",
                title: "Classic Butter Chicken Kit",
                brand: "AnyFeast Chef",
                weight: "Net Wt: 900g",
                price: 449,
                image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=500&q=80",
                category: "curries"
            },
            {
                id: "palak-paneer-kit",
                title: "Palak Paneer Kit",
                brand: "AnyFeast Veg",
                weight: "Net Wt: 750g",
                price: 349,
                image: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                category: "curries"
            },
            {
                id: "hyd-biryani-kit",
                title: "Hyderabadi Chicken Biryani",
                brand: "AnyFeast Royal",
                weight: "Net Wt: 1.2kg",
                price: 599,
                image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&q=80",
                category: "rice"
            },
            {
                id: "veg-pulao-kit",
                title: "Vegetable Pulao Kit",
                brand: "AnyFeast Veg",
                weight: "Net Wt: 600g",
                price: 299,
                image: "https://images.unsplash.com/photo-1707339088654-117df66bd55c?q=80&w=1671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                category: "rice"
            },
            {
                id: "garlic-naan-kit",
                title: "Garlic Naan Mix",
                brand: "AnyFeast Bakery",
                weight: "Net Wt: 400g",
                price: 199,
                image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500&q=80",
                category: "breads"
            },
            {
                id: "samosa-kit",
                title: "Punjabi Samosa Kit",
                brand: "AnyFeast Snacks",
                weight: "Net Wt: 500g",
                price: 249,
                image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80",
                category: "starters"
            },
            {
                id: "gulab-jamun-kit",
                title: "Gulab Jamun Mix",
                brand: "AnyFeast Sweets",
                weight: "Net Wt: 300g",
                price: 199,
                image: "https://images.unsplash.com/photo-1736752346246-61f4daedfde0?q=80&w=983&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                category: "desserts"
            }
        ]
    },
    italian: {
        label: "Italian",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "pasta", label: "Pasta", icon: "Utensils" },
            { id: "pizza", label: "Pizza", icon: "Circle" },
            { id: "risotto", label: "Risotto", icon: "Bowl" },
            { id: "antipasti", label: "Antipasti", icon: "Grape" },
            { id: "desserts", label: "Desserts", icon: "Candy" },
        ],
        products: [
            { id: "carbonara", title: "Classic Carbonara Kit", category: "pasta", price: 499, weight: "Net Wt: 450g", brand: "Chef's Special", image: "https://images.unsplash.com/photo-1612874742237-9828fa605615?w=500&q=80" },
            { id: "margherita", title: "Margherita Pizza DIY Kit", category: "pizza", price: 399, weight: "Net Wt: 600g", brand: "Family Favorite", image: "https://images.unsplash.com/photo-1574071318008-18baea2208bb?w=500&q=80" },
            { id: "risotto-mushroom", title: "Wild Mushroom Risotto", category: "risotto", price: 549, weight: "Net Wt: 400g", brand: "Vegetarian", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=500&q=80" },
            { id: "tiramisu", title: "Tiramisu Kit", category: "desserts", price: 449, weight: "Net Wt: 350g", brand: "No-Bake", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80" },
            { id: "gnocchi", title: "Pesto Genovese Gnocchi", category: "pasta", price: 429, weight: "Net Wt: 500g", brand: "Fresh Basil", image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&q=80" }
        ]
    },
    chinese: {
        label: "Chinese",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "stir-fry", label: "Stir-Fry", icon: "Flame" },
            { id: "dim-sum", label: "Dim Sum", icon: "Circle" },
            { id: "noodles", label: "Noodles", icon: "Utensils" },
            { id: "rice", label: "Rice", icon: "Bowl" },
            { id: "soups", label: "Soups", icon: "Cup" },
        ],
        products: [
            { id: "schezwan-chicken", title: "Schezwan Chicken Stir-Fry", category: "stir-fry", price: 449, weight: "Net Wt: 550g", brand: "Spicy", image: "https://images.unsplash.com/photo-1525755617299-72594cccc74f?w=500&q=80" },
            { id: "dim-sum-veg", title: "Crystal Veg Dim Sum Kit", category: "dim-sum", price: 399, weight: "Net Wt: 300g", brand: "Steamer Friendly", image: "https://images.unsplash.com/photo-1496116218417-1a781b1c423c?w=500&q=80" },
            { id: "kung-pao-tofu", title: "Kung Pao Tofu Kit", category: "stir-fry", price: 379, weight: "Net Wt: 450g", brand: "Vegan Option", image: "https://images.unsplash.com/photo-1582234372551-2856bb75c747?w=500&q=80" },
            { id: "hakka-noodles", title: "Hakka Noodles Combo", category: "noodles", price: 299, weight: "Net Wt: 400g", brand: "Street Style", image: "https://images.unsplash.com/photo-1552611052-33e04de081de?w=500&q=80" },
            { id: "corn-soup", title: "Sweet Corn Chicken Soup", category: "soups", price: 249, weight: "Net Wt: 350g", brand: "Comfort Food", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80" }
        ]
    },
    korean: {
        label: "Korean",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "bbq", label: "BBQ", icon: "Flame" },
            { id: "stews", label: "Stews", icon: "Soup" },
            { id: "noodles", label: "Noodles", icon: "Utensils" },
            { id: "rice-bowls", label: "Rice Bowls", icon: "Bowl" },
            { id: "sides", label: "Sides", icon: "Circle" },
        ],
        products: [
            { id: "bibimbap", title: "Classic Bibimbap Kit", category: "rice-bowls", price: 499, weight: "Net Wt: 500g", brand: "Includes Gochujang", image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=500&q=80" },
            { id: "tteokbokki", title: "Tteokbokki (Spicy Rice Cakes)", category: "stews", price: 399, weight: "Net Wt: 400g", brand: "Chewy & Spicy", image: "https://images.unsplash.com/photo-1679581083578-94eae6e8d7a4?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
            { id: "kimchi-jjigae", title: "Kimchi Jjigae (Stew)", category: "stews", price: 449, weight: "Net Wt: 600g", brand: "Fermented Goodness", image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=500&q=80" },
            { id: "bulgogi-marinade", title: "Bulgogi Beef Marinade Kit", category: "bbq", price: 599, weight: "Net Wt: 450g", brand: "Sweet & Savory", image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500&q=80" },
            { id: "japchae", title: "Japchae (Glass Noodles)", category: "noodles", price: 349, weight: "Net Wt: 350g", brand: "Festive Dish", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=80" }
        ]
    },
    thai: {
        label: "Thai",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "curries", label: "Curries", icon: "Flame" },
            { id: "stir-fry", label: "Stir-Fry", icon: "Utensils" },
            { id: "soups", label: "Soups", icon: "Bowl" },
            { id: "salads", label: "Salads", icon: "Leaf" },
            { id: "noodles", label: "Noodles", icon: "Utensils" },
        ],
        products: [
            { id: "thai-green-curry", title: "Thai Green Curry Kit", category: "curries", price: 449, weight: "Net Wt: 500g", brand: "Includes Coconut Milk", image: "https://images.unsplash.com/photo-1534939561126-855f86b12858?w=500&q=80" },
            { id: "pad-thai", title: "Pad Thai Noodle Kit", category: "noodles", price: 399, weight: "Net Wt: 400g", brand: "Tangy Tamarind", image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=500&q=80" },
            { id: "tom-yum", title: "Tom Yum Soup Kit", category: "soups", price: 349, weight: "Net Wt: 450g", brand: "Hot & Sour", image: "https://images.unsplash.com/photo-1548943487-a2e4e43b485c?w=500&q=80" },
            { id: "pad-krapow", title: "Thai Basil Chicken (Pad Krapow)", category: "stir-fry", price: 379, weight: "Net Wt: 350g", brand: "Street Classic", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&q=80" },
            { id: "som-tum", title: "Som Tum (Papaya Salad)", category: "salads", price: 299, weight: "Net Wt: 300g", brand: "Fresh & Zesty", image: "https://images.unsplash.com/photo-1563507850-20dc9907106e?w=500&q=80" }
        ]
    },
    japanese: {
        label: "Japanese",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "sushi", label: "Sushi", icon: "Circle" },
            { id: "ramen", label: "Ramen", icon: "Bowl" },
            { id: "bowls", label: "Bowls", icon: "Soup" },
            { id: "fried", label: "Fried", icon: "Flame" },
            { id: "appetizers", label: "Appetizers", icon: "Utensils" },
        ],
        products: [
            { id: "shoyu-ramen", title: "Shoyu Ramen Kit", category: "ramen", price: 499, weight: "Net Wt: 550g", brand: "Authentic Broth", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80" },
            { id: "sushi-kit", title: "Sushi Rolling Kit (Veg)", category: "sushi", price: 599, weight: "Net Wt: 400g", brand: "Includes Mat", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80" },
            { id: "katsu-curry", title: "Chicken Katsu Curry", category: "bowls", price: 449, weight: "Net Wt: 500g", brand: "Crispy & Rich", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=500&q=80" },
            { id: "teriyaki-salmon", title: "Teriyaki Salmon Bowl", category: "bowls", price: 649, weight: "Net Wt: 450g", brand: "Healthy Choice", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80" },
            { id: "miso-soup", title: "Miso Soup & Tofu", category: "appetizers", price: 249, weight: "Net Wt: 200g", brand: "Light Meal", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80" }
        ]
    },
    mexican: {
        label: "Mexican",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "tacos", label: "Tacos", icon: "Circle" },
            { id: "burritos", label: "Burritos", icon: "Wrap" },
            { id: "salsas", label: "Salsas", icon: "Bowl" },
            { id: "enchiladas", label: "Enchiladas", icon: "Soup" },
            { id: "sides", label: "Sides", icon: "Utensils" },
        ],
        products: [
            { id: "nachos-kit", title: "Loaded Nachos Kit", category: "sides", price: 399, weight: "Net Wt: 400g", brand: "Party Snack", image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&q=80" },
            { id: "fajita-kit", title: "Chicken Fajita Kit", category: "tacos", price: 449, weight: "Net Wt: 500g", brand: "Sizzling", image: "https://images.unsplash.com/photo-1690519315565-c31ce99f8d58?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
            { id: "burrito-bowl", title: "Beef Burrito Bowl", category: "burritos", price: 499, weight: "Net Wt: 550g", brand: "Filling Meal", image: "https://images.unsplash.com/photo-1566740933430-b5e70b06d2d5?w=500&q=80" },
            { id: "guacamole-kit", title: "Guacamole & Salsa DIY", category: "salsas", price: 299, weight: "Net Wt: 300g", brand: "Fresh Avocados", image: "https://images.unsplash.com/photo-1588137372308-15f75323a675?w=500&q=80" },
            { id: "enchilada-bake", title: "Cheesy Enchilada Bake", category: "enchiladas", price: 429, weight: "Net Wt: 600g", brand: "Oven Ready", image: "https://images.unsplash.com/photo-1498654364264-5e856b6bb047?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
        ]
    },
    turkish: {
        label: "Turkish",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "kebabs", label: "Kebabs", icon: "Flame" },
            { id: "meze", label: "Meze", icon: "Bowl" },
            { id: "breads", label: "Breads", icon: "Cookie" },
            { id: "wraps", label: "Wraps", icon: "Wrap" },
            { id: "desserts", label: "Desserts", icon: "Candy" },
        ],
        products: [
            { id: "shish-kebab", title: "Chicken Shish Kebab", category: "kebabs", price: 449, weight: "Net Wt: 500g", brand: "Grill Ready", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80" },
            { id: "lamb-kofta", title: "Lamb Kofta Wrap", category: "wraps", price: 499, weight: "Net Wt: 450g", brand: "Includes Lavash", image: "https://images.unsplash.com/photo-1692106914406-093b0df73a10?q=80&w=2074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
            { id: "falafel-hummus", title: "Falafel & Hummus Platter", category: "meze", price: 399, weight: "Net Wt: 400g", brand: "Vegetarian", image: "https://images.unsplash.com/photo-1593001874117-c99c800e3eb7?w=500&q=80" },
            { id: "turkish-pide", title: "Turkish Pide (Flatbread)", category: "breads", price: 349, weight: "Net Wt: 350g", brand: "Cheese & Spinach", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500&q=80" },
            { id: "baklava", title: "Baklava Selection", category: "desserts", price: 599, weight: "Net Wt: 300g", brand: "Sweet Treat", image: "https://images.unsplash.com/photo-1579372786545-ea65448d7af9?w=500&q=80" }
        ]
    },
    french: {
        label: "French",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "bakery", label: "Bakery", icon: "Cookie" },
            { id: "mains", label: "Mains", icon: "Utensils" },
            { id: "soups", label: "Soups", icon: "Bowl" },
            { id: "salads", label: "Salads", icon: "Leaf" },
            { id: "desserts", label: "Desserts", icon: "Candy" },
        ],
        products: [
            { id: "ratatouille", title: "Ratatouille Kit", category: "mains", price: 399, weight: "Net Wt: 500g", brand: "Provencal Classic", image: "https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?w=500&q=80" },
            { id: "coq-au-vin", title: "Coq au Vin (Chicken in Wine)", category: "mains", price: 549, weight: "Net Wt: 800g", brand: "Rich Stew", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500&q=80" },
            { id: "french-onion", title: "French Onion Soup", category: "soups", price: 349, weight: "Net Wt: 450g", brand: "Cheesy Croutons", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80" },
            { id: "croque-monsieur", title: "Croque Monsieur Kit", category: "bakery", price: 399, weight: "Net Wt: 350g", brand: "Bistro Sandwich", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80" },
            { id: "crepes", title: "Crepes Suzette", category: "desserts", price: 299, weight: "Net Wt: 250g", brand: "Orange Sauce", image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?w=500&q=80" }
        ]
    },
    greek: {
        label: "Greek",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "gyros", label: "Gyros", icon: "Wrap" },
            { id: "salads", label: "Salads", icon: "Leaf" },
            { id: "dips", label: "Dips", icon: "Bowl" },
            { id: "bakes", label: "Bakes", icon: "Utensils" },
            { id: "grills", label: "Grills", icon: "Flame" },
        ],
        products: [
            { id: "chicken-gyros", title: "Chicken Gyros Kit", category: "gyros", price: 429, weight: "Net Wt: 500g", brand: "With Tzatziki", image: "https://images.unsplash.com/photo-1529006557810-274b9b2eb785?w=500&q=80" },
            { id: "moussaka", title: "Moussaka Bake", category: "bakes", price: 499, weight: "Net Wt: 700g", brand: "Eggplant & Meat", image: "https://images.unsplash.com/photo-1534352956036-c01ac18bd980?w=500&q=80" },
            { id: "greek-salad", title: "Greek Salad (Horiatiki)", category: "salads", price: 349, weight: "Net Wt: 400g", brand: "Feta Block", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&q=80" },
            { id: "souvlaki", title: "Souvlaki Skewers", category: "grills", price: 449, weight: "Net Wt: 450g", brand: "Lemon & Oregano", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80" },
            { id: "spanakopita", title: "Spanakopita Triangles", category: "bakes", price: 399, weight: "Net Wt: 300g", brand: "Spinach Pie", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500&q=80" }
        ]
    },
    vietnamese: {
        label: "Vietnamese",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "pho", label: "Pho", icon: "Soup" },
            { id: "banh-mi", label: "Banh Mi", icon: "Cookie" },
            { id: "rolls", label: "Rolls", icon: "Wrap" },
            { id: "rice", label: "Rice", icon: "Bowl" },
            { id: "salads", label: "Salads", icon: "Leaf" },
        ],
        products: [
            { id: "beef-pho", title: "Beef Pho Noodle Soup", category: "pho", price: 499, weight: "Net Wt: 800g", brand: "Aromatic Broth", image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=500&q=80" },
            { id: "banh-mi", title: "Banh Mi Sandwich Kit", category: "banh-mi", price: 399, weight: "Net Wt: 400g", brand: "Pickled Veggies", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80" },
            { id: "summer-rolls", title: "Fresh Summer Rolls", category: "rolls", price: 349, weight: "Net Wt: 300g", brand: "Rice Paper", image: "https://images.unsplash.com/photo-1548326028-2919216f2bf9?w=500&q=80" },
            { id: "chicken-rice", title: "Lemongrass Chicken Rice", category: "rice", price: 429, weight: "Net Wt: 500g", brand: "Citrusy", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80" },
            { id: "bun-cha", title: "Bun Cha (Pork Meatballs)", category: "mains", price: 449, weight: "Net Wt: 450g", brand: "Dipping Sauce", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&q=80" }
        ]
    },
    spanish: {
        label: "Spanish",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "tapas", label: "Tapas", icon: "Circle" },
            { id: "paella", label: "Paella", icon: "Bowl" },
            { id: "seafood", label: "Seafood", icon: "Fish" },
            { id: "stews", label: "Stews", icon: "Soup" },
            { id: "churros", label: "Churros", icon: "Candy" },
        ],
        products: [
            { id: "paella-kit", title: "Seafood Paella Kit", category: "paella", price: 699, weight: "Net Wt: 800g", brand: "Saffron Rice", image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=500&q=80" },
            { id: "patatas-bravas", title: "Patatas Bravas", category: "tapas", price: 299, weight: "Net Wt: 400g", brand: "Spicy Sauce", image: "https://images.unsplash.com/photo-1565599837634-134bc3aadce8?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
            { id: "garlic-prawns", title: "Garlic Prawns (Gambas)", category: "tapas", price: 549, weight: "Net Wt: 300g", brand: "Sizzling", image: "https://images.unsplash.com/photo-1539136788036-3bc0147dc7ebd?w=500&q=80" },
            { id: "spanish-omelette", title: "Spanish Omelette (Tortilla)", category: "mains", price: 349, weight: "Net Wt: 500g", brand: "Potato & Egg", image: "https://images.unsplash.com/photo-1582234372551-2856bb75c747?w=500&q=80" },
            { id: "churros-kit", title: "Churros with Chocolate", category: "churros", price: 399, weight: "Net Wt: 350g", brand: "Dipping Sauce", image: "https://images.unsplash.com/photo-1624300626371-8dd986e68058?w=500&q=80" }
        ]
    },
    lebanese: {
        label: "Lebanese",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "mezze", label: "Mezze", icon: "Bowl" },
            { id: "grills", label: "Grills", icon: "Flame" },
            { id: "wraps", label: "Wraps", icon: "Wrap" },
            { id: "salads", label: "Salads", icon: "Leaf" },
            { id: "breads", label: "Breads", icon: "Cookie" },
        ],
        products: [
            { id: "shawarma-kit", title: "Chicken Shawarma Kit", category: "wraps", price: 429, weight: "Net Wt: 500g", brand: "Garlic Sauce", image: "https://images.unsplash.com/photo-1529006557810-274b9b2eb785?w=500&q=80" },
            { id: "tabbouleh", title: "Tabbouleh Salad", category: "salads", price: 299, weight: "Net Wt: 300g", brand: "Parsley & Bulgur", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&q=80" },
            { id: "mezze-trio", title: "Mezze Platter Trio", category: "mezze", price: 499, weight: "Net Wt: 500g", brand: "Hummus, Baba Ganoush", image: "https://images.unsplash.com/photo-1541529086526-db283c563270?w=500&q=80" },
            { id: "shish-tawook", title: "Shish Tawook", category: "grills", price: 449, weight: "Net Wt: 450g", brand: "Marinated Chicken", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80" },
            { id: "fattoush", title: "Fattoush Salad", category: "salads", price: 349, weight: "Net Wt: 350g", brand: "Crispy Pita", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&q=80" }
        ]
    },
    brazilian: {
        label: "Brazilian",
        categories: [
            { id: "all", label: "All", icon: "UtensilsCrossed" },
            { id: "bbq", label: "BBQ", icon: "Flame" },
            { id: "stews", label: "Stews", icon: "Soup" },
            { id: "snacks", label: "Snacks", icon: "Circle" },
            { id: "sides", label: "Sides", icon: "Utensils" },
            { id: "sweets", label: "Sweets", icon: "Candy" },
        ],
        products: [
            { id: "feijoada", title: "Feijoada (Black Bean Stew)", category: "stews", price: 499, weight: "Net Wt: 700g", brand: "National Dish", image: "https://images.unsplash.com/photo-1579631542720-3a87824fff86?w=500&q=80" },
            { id: "picanha", title: "Picanha Steak Kit", category: "bbq", price: 899, weight: "Net Wt: 600g", brand: "Prime Cut", image: "https://images.unsplash.com/photo-1558030006-4506719a69d0?w=500&q=80" },
            { id: "coxinha", title: "Coxinha (Chicken Croquettes)", category: "snacks", price: 399, weight: "Net Wt: 350g", brand: "Street Food", image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?w=500&q=80" },
            { id: "moqueca", title: "Moqueca (Fish Stew)", category: "stews", price: 549, weight: "Net Wt: 600g", brand: "Coconut Base", image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=500&q=80" },
            { id: "brigadeiro", title: "Brigadeiro (Chocolate)", category: "sweets", price: 299, weight: "Net Wt: 200g", brand: "Fudge Balls", image: "https://images.unsplash.com/photo-1579372786545-ea65448d7af9?w=500&q=80" }
        ]
    }
};

export const getKitBySlug = (slug: string) => {
    for (const cuisine in kitsData) {
        const product = kitsData[cuisine].products.find(p => p.id === slug);
        if (product) return product;
    }
    return undefined;
};
