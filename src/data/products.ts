export interface Product {
    id: string;
    title: string;
    image: string;
    price: number;
    discountPrice?: number;
    rating: number;
    reviews: number;
    isVeg: boolean;
    category: "Meal Kits" | "Spices" | "Ready-to-Eat" | "Desserts";
    isBestSeller?: boolean;
    isNew?: boolean;
    isSpicy?: boolean;
}

export const products: Product[] = [
    {
        id: "1",
        title: "Classic Butter Chicken Kit",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1000&auto=format&fit=crop",
        price: 599,
        discountPrice: 499,
        rating: 4.8,
        reviews: 120,
        isVeg: false,
        category: "Meal Kits",
        isBestSeller: true,
    },
    {
        id: "2",
        title: "Paneer Tikka Masala Kit",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1000&auto=format&fit=crop",
        price: 549,
        discountPrice: 449,
        rating: 4.7,
        reviews: 95,
        isVeg: true,
        category: "Meal Kits",
        isBestSeller: true,
        isSpicy: true,
    },
    {
        id: "3",
        title: "Authentic Garam Masala",
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1000&auto=format&fit=crop",
        price: 249,
        rating: 4.9,
        reviews: 210,
        isVeg: true,
        category: "Spices",
    },
    {
        id: "4",
        title: "Family Pasta Night Bundle",
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=1000&auto=format&fit=crop",
        price: 899,
        discountPrice: 799,
        rating: 4.6,
        reviews: 80,
        isVeg: true,
        category: "Meal Kits",
        isNew: true,
    },
    {
        id: "5",
        title: "Spicy Szechuan Sauce",
        image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?q=80&w=1000&auto=format&fit=crop",
        price: 199,
        rating: 4.5,
        reviews: 65,
        isVeg: true,
        category: "Ready-to-Eat",
        isSpicy: true,
    },
    {
        id: "6",
        title: "Belgian Chocolate Brownie Mix",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1000&auto=format&fit=crop",
        price: 399,
        discountPrice: 349,
        rating: 4.9,
        reviews: 150,
        isVeg: true,
        category: "Desserts",
    },
    {
        id: "7",
        title: "Thai Green Curry Paste",
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1000&auto=format&fit=crop",
        price: 299,
        rating: 4.7,
        reviews: 45,
        isVeg: true,
        category: "Spices",
        isSpicy: true,
    },
    {
        id: "8",
        title: "Mediterranean Hummus Pack",
        image: "/products/mediterranean-hummus.png",
        price: 199,
        rating: 4.6,
        reviews: 110,
        isVeg: true,
        category: "Ready-to-Eat",
    }
];
