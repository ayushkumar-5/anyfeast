
export interface Product {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    rating: number;
    reviews: number;
    image: string;
    tags: string[];
    prepTime: string; // e.g., "20 min"
    category: string;
}

const products: Product[] = [
    // Offers
    {
        id: "offer-1",
        name: "Braised Paneer Kit",
        price: 499,
        originalPrice: 699,
        rating: 4.8,
        reviews: 124,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80",
        tags: ["Vegetarian", "Spicy", "Indian"],
        prepTime: "20 min",
        category: "offers"
    },
    {
        id: "offer-2",
        name: "Bloody Eyeball Pasta",
        price: 899,
        originalPrice: 1200,
        rating: 4.9,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1608835291093-394b0c943a75?w=500&q=80", // Spooky pastaish
        tags: ["Halloween", "Limited", "Pasta"],
        prepTime: "30 min",
        category: "offers"
    },

    // Desserts
    {
        id: "dessert-1",
        name: "Golden Peach Brioche Trifles",
        price: 350,
        rating: 4.7,
        reviews: 56,
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&q=80", // Peach dessert
        tags: ["Sweet", "Fruit", "Dessert"],
        prepTime: "15 min",
        category: "desserts"
    },
    {
        id: "dessert-2",
        name: "Churros Kit",
        price: 299,
        rating: 4.6,
        reviews: 210,
        image: "https://images.unsplash.com/photo-1624371414361-e670edf4898d?w=500&q=80",
        tags: ["Mexican", "Sweet", "Snack"],
        prepTime: "25 min",
        category: "desserts"
    },

    // Breakfast
    {
        id: "breakfast-1",
        name: "Silken Tofu Soup",
        price: 250,
        rating: 4.5,
        reviews: 45,
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80",
        tags: ["Vegan", "Soup", "Breakfast"],
        prepTime: "10 min",
        category: "breakfast"
    },
    {
        id: "breakfast-2",
        name: "Masala Omelette Kit",
        price: 199,
        rating: 4.8,
        reviews: 320,
        image: "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=500&q=80", // Omelette
        tags: ["High Protein", "Breakfast", "Indian"],
        prepTime: "15 min",
        category: "breakfast"
    }
];

export function getProductsByCategory(category: string): Product[] {
    if (category === 'all') {
        return products;
    }
    return products.filter(product => product.category === category);
}

export function getAllProducts(): Product[] {
    return products;
}
