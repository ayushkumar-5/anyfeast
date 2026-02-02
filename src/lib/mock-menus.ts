export interface Meal {
    id: string;
    name: string;
    calories: number;
    protein: string;
    image: string;
    time: string;
}

export interface DailyMenu {
    breakfast: Meal;
    lunch: Meal;
    snack: Meal;
    dinner: Meal;
}

export const VEG_MENU: DailyMenu = {
    breakfast: {
        id: "v1",
        name: "Paneer Paratha & Curd",
        calories: 450,
        protein: "14g",
        image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=1000",
        time: "15m",
    },
    lunch: {
        id: "v2",
        name: "Dal Tadka & Brown Rice",
        calories: 520,
        protein: "18g",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1000",
        time: "25m",
    },
    snack: {
        id: "v3",
        name: "Masala Roasted Chickpeas",
        calories: 180,
        protein: "8g",
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=1000",
        time: "10m",
    },
    dinner: {
        id: "v4",
        name: "Palak Paneer & Roti",
        calories: 480,
        protein: "20g",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1000",
        time: "30m",
    },
};

export const NON_VEG_MENU: DailyMenu = {
    breakfast: {
        id: "n1",
        name: "Masala Omelette & Toast",
        calories: 420,
        protein: "22g",
        image: "https://images.unsplash.com/photo-1525351440155-c566f1c24eb7?q=80&w=1000",
        time: "15m",
    },
    lunch: {
        id: "n2",
        name: "Grilled Chicken Salad",
        calories: 550,
        protein: "45g",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000",
        time: "20m",
    },
    snack: {
        id: "n3",
        name: "Greek Yogurt & Berries",
        calories: 150,
        protein: "15g",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1000",
        time: "5m",
    },
    dinner: {
        id: "n4",
        name: "Butter Chicken & Naan (Light)",
        calories: 600,
        protein: "35g",
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1000",
        time: "40m",
    },
};

export const VEGAN_MENU: DailyMenu = {
    breakfast: {
        id: "ve1",
        name: "Tofu Scramble",
        calories: 380,
        protein: "18g",
        image: "https://images.unsplash.com/photo-1512485800893-b08ec1ea59b1?q=80&w=1000",
        time: "20m",
    },
    lunch: {
        id: "ve2",
        name: "Buddha Bowl (Quinoa & Chikpeas)",
        calories: 500,
        protein: "22g",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000",
        time: "25m",
    },
    snack: {
        id: "ve3",
        name: "Apple & Almond Butter",
        calories: 200,
        protein: "6g",
        image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?q=80&w=1000",
        time: "5m",
    },
    dinner: {
        id: "ve4",
        name: "Lentil Curry with Rice",
        calories: 450,
        protein: "20g",
        image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=1000",
        time: "35m",
    },
};
