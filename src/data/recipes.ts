export interface Recipe {
    id: string;
    title: string;
    image: string;
    time: number; // in minutes
    calories: number;
    servings: number;
    category: "Breakfast" | "Lunch" | "Dinner" | "Snack";
    diet: "Veg" | "Non-Veg" | "Vegan";
}

export const recipes: Recipe[] = [
    {
        id: "1",
        title: "Paneer Butter Masala",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=1000&auto=format&fit=crop",
        time: 40,
        calories: 450,
        servings: 4,
        category: "Dinner",
        diet: "Veg",
    },
    {
        id: "2",
        title: "Grilled Chicken Salad",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop",
        time: 20,
        calories: 320,
        servings: 2,
        category: "Lunch",
        diet: "Non-Veg",
    },
    {
        id: "3",
        title: "Kids' Mac & Cheese",
        image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=1000&auto=format&fit=crop",
        time: 25,
        calories: 380,
        servings: 4,
        category: "Lunch",
        diet: "Veg",
    },
    {
        id: "4",
        title: "Spicy Beef Tacos",
        image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=1000&auto=format&fit=crop",
        time: 30,
        calories: 520,
        servings: 3,
        category: "Dinner",
        diet: "Non-Veg",
    },
    {
        id: "5",
        title: "Vegan Buddha Bowl",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop",
        time: 15,
        calories: 290,
        servings: 1,
        category: "Lunch",
        diet: "Vegan",
    },
    {
        id: "6",
        title: "Berry Smoothie Bowl",
        image: "https://images.unsplash.com/photo-1494597564530-871f2b93ac55?q=80&w=1000&auto=format&fit=crop",
        time: 10,
        calories: 220,
        servings: 1,
        category: "Breakfast",
        diet: "Vegan",
    },
    {
        id: "7",
        title: "Lemon Herb Salmon",
        image: "/recipes/lemon-herb-salmon.png",
        time: 35,
        calories: 480,
        servings: 2,
        category: "Dinner",
        diet: "Non-Veg",
    },
    {
        id: "8",
        title: "Avocado Toast",
        image: "/recipes/avocado-toast.png",
        time: 10,
        calories: 250,
        servings: 1,
        category: "Breakfast",
        diet: "Veg",
    },
    {
        id: "9",
        title: "Chocolate Lava Cake",
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=1000&auto=format&fit=crop",
        time: 45,
        calories: 550,
        servings: 2,
        category: "Snack",
        diet: "Veg",
    },
    {
        id: "10",
        title: "Quinoa Veggie Stir-fry",
        image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?q=80&w=1000&auto=format&fit=crop",
        time: 30,
        calories: 340,
        servings: 2,
        category: "Dinner",
        diet: "Vegan",
    },
];
