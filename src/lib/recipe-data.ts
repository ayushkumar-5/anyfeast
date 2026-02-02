export interface Recipe {
    id: string;
    title: string;
    description: string;
    longDescription: string[];
    prepTime: string;
    cookTime: string;
    servings: number;
    calories: number;
    rating: number;
    reviews: number;
    image: string;
    author: {
        name: string;
        image: string;
    };
    tags: string[];
    ingredients: string[];
    methods: {
        name: string;
        steps: string[];
    }[];
    reviewsList: {
        id: string;
        user: string;
        rating: number;
        comment: string;
        date: string;
    }[];
}

const recipes: Recipe[] = [
    {
        id: "chicken-tikka",
        title: "Easy Chicken Tikka (Four Ways)",
        description: "Undoubtedly the most popular Indian dish around the world, Chicken Tikka features bite-sized chicken pieces marinated in yogurt and spices.",
        longDescription: [
            "Chicken Tikka is undoubtedly the most popular Indian dish around the world. It is also one of the most ordered dishes in Indian restaurants. 'Tikka' refers to a piece of meat, such as a cutlet. Chicken Tikka is bite-sized chicken pieces marinated in spiced yogurt.",
            "Traditionally, Chicken Tikka is grilled in a tandoor (clay oven), which imparts a smoky, charred flavor that is its signature. However, you don't need a tandoor to make delicious tikka at home. We've perfected four different cooking methods to suit whatever equipment you have on hand.",
            "The key to great tikka lies in the double marination. The first marinade with lemon juice and salt tenderizes the meat, while the second yogurt-based marinade infuses it with bold spices. This technique ensures that every bite is juicy, flavorful, and perfectly cooked."
        ],
        prepTime: "15 min",
        cookTime: "20 min",
        servings: 4,
        calories: 320,
        rating: 5.0,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=1200&q=80",
        author: {
            name: "Vasanti",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80"
        },
        tags: ["Indian", "Gluten-Free", "High Protein"],
        ingredients: [
            "1 lb Boneless Chicken Breast (cubed)",
            "1/2 cup Thick Greek Yogurt",
            "1 tbsp Ginger-Garlic Paste",
            "1 tbsp Lemon Juice",
            "2 tsp Kashmiri Red Chili Powder",
            "1 tsp Garam Masala",
            "1 tsp Cumin Powder",
            "1 tsp Coriander Powder",
            "1/2 tsp Turmeric Powder",
            "1 tbsp Mustard Oil (or neutral oil)",
            "1 tsp Kasuri Methi (Dried Fenugreek Leaves)",
            "Salt to taste",
            "Butter for basting"
        ],
        methods: [
            {
                name: "Stovetop",
                steps: [
                    "Heat a grill pan or heavy skillet over medium-high heat. Add a tablespoon of oil.",
                    "Place chicken pieces in the pan in a single layer. Do not overcrowd.",
                    "Cook for 3-4 minutes on one side until charred and browned.",
                    "Flip and cook for another 3-4 minutes on the other side.",
                    "Brush with melted butter and cook for 1 more minute until fully cooked through."
                ]
            },
            {
                name: "Oven (Broil)",
                steps: [
                    "Preheat your oven to the highest broil setting.",
                    "Thread the chicken pieces onto metal skewers or soaked wooden skewers.",
                    "Place skewers on a wire rack over a baking sheet lined with foil.",
                    "Broil on the top rack for 10-12 minutes, turning once halfway through.",
                    "Baste with butter in the last 2 minutes for extra shine and flavor."
                ]
            },
            {
                name: "Gas Grill",
                steps: [
                    "Preheat your gas grill to high heat (around 450°F).",
                    "Clean and oil the grill grates.",
                    "Place skewered chicken directly on the grates.",
                    "Grill for 8-10 minutes, turning occasionally to ensure even charring.",
                    "Remove when internal temperature reaches 165°F."
                ]
            },
            {
                name: "Charcoal Grill",
                steps: [
                    "Prepare your charcoal grill for direct high heat.",
                    "When coals are white-hot and covered in ash, place the skewers on the grill.",
                    "Cook for 8-10 minutes, turning often to prevent burning but allowing for a nice char.",
                    "The smoky flavor from the charcoal will give the most authentic taste."
                ]
            }
        ],
        reviewsList: [
            {
                id: "r1",
                user: "Sara M.",
                rating: 5,
                comment: "Absolutely delicious! The stovetop method worked perfectly for me.",
                date: "2 days ago"
            },
            {
                id: "r2",
                user: "John D.",
                rating: 5,
                comment: "Better than my local takeout. The marinade is spot on.",
                date: "1 week ago"
            },
            {
                id: "r3",
                user: "Priya K.",
                rating: 4,
                comment: "Great recipe but a bit spicy for my kids. Will reduce chili next time.",
                date: "2 weeks ago"
            }
        ]
    },
    {
        id: "desi-chowmein",
        title: "Street Style Desi Chowmein",
        description: "Spicy, tangy, and loaded with crunchy veggies. The ultimate Indo-Chinese street food comfort.",
        longDescription: [
            "The 'Thela' (Street Cart) Legacy. If you grew up in India, you know that Chowmein isn't just noodles; it's an emotion. Unlike authentic Chinese noodles which are subtle, 'Desi' Chowmein is bold, greasy, and unapologetically spicy. It represents the beautiful chaotic fusion of Indian spices with Chinese wok techniques.",
            "The secret lies in the 'Dhuan' (Smoke) flavor achieved by tossing noodles in a scorching hot wok with soy sauce, vinegar, and a special chili paste. It's a quick, high-heat cooking process that retains the crunch of the vegetables while coating the noodles in a glossy, savory sauce.",
            "This recipe recreates that nostalgic street-side flavor right in your kitchen, perfect for a Friday night indulgence."
        ],
        prepTime: "20 min",
        cookTime: "10 min",
        servings: 2,
        calories: 450,
        rating: 4.8,
        reviews: 95,
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=1200&q=80",
        author: {
            name: "Pankaj Kale",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80"
        },
        tags: ["Indo-Chinese", "Street Food", "Spicy"],
        ingredients: [
            "2 packs Hakka Noodles (boiled)",
            "1 cup Cabbage, shredded",
            "1/2 cup Carrots, julienned",
            "1/2 cup Capsicum, sliced",
            "2 tbsp Dark Soy Sauce",
            "1 tbsp Green Chili Sauce",
            "1 tbsp Vinegar",
            "1 tsp Black Pepper",
            "1 tbsp Schezwan Sauce (optional)",
            "Salt to taste",
            "Oil for stir-frying"
        ],
        methods: [
            {
                name: "Wok Toss",
                steps: [
                    "Boil noodles to 90% done, drain, and oil them to prevent sticking.",
                    "Heat a wok until smoking hot. Add oil, ginger, and garlic.",
                    "Throw in veggies and toss on high heat for 1 minute (keep them crunchy!).",
                    "Add noodles and sauces. Toss vigorously for 2 minutes so they get evenly coated.",
                    "Finish with spring onions and serve hot."
                ]
            }
        ],
        reviewsList: [
            {
                id: "dc1",
                user: "Rahul S.",
                rating: 5,
                comment: "Best chowmein I've made at home! Tastes exactly like street food.",
                date: "3 days ago"
            },
            {
                id: "dc2",
                user: "Amit P.",
                rating: 4,
                comment: "Great flavor, but I added more chili sauce for extra heat.",
                date: "1 week ago"
            },
            {
                id: "dc3",
                user: "Sneha G.",
                rating: 5,
                comment: "My kids loved it. The veggies stayed crunchy.",
                date: "2 weeks ago"
            }
        ]
    },
    {
        id: "chicken-chargha",
        title: "Lahori Chicken Chargha",
        description: "Whole chicken, deeply marinated, steamed till tender, and flash-fried for a crispy skin.",
        longDescription: [
            "The Pride of Lahore. 'Chargha' literally means 'Chicken' in Pashto. This dish is legendary in the streets of Lahore. Unlike regular fried chicken, Chargha is unique because of its double-cooking technique.",
            "First, the whole chicken is marinated in yogurt and spices, then steamed to ensure the meat is fall-off-the-bone tender. Finally, it is flash-fried to create a crispy, spicy crust. This locks in the moisture while giving you that satisfying crunch.",
            "It represents a festive meal, often served as a centerpiece with Naan and tangy tamarind chutney to cut through the richness."
        ],
        prepTime: "30 min",
        cookTime: "45 min",
        servings: 4,
        calories: 580,
        rating: 4.9,
        reviews: 210,
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=1200&q=80",
        author: {
            name: "Chef Ranveer",
            image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&q=80"
        },
        tags: ["Pakistani", "Fried Chicken", "Feast"],
        ingredients: [
            "1 Whole Chicken (skinless, with deep cuts)",
            "1 cup Thick Yogurt",
            "2 tbsp Lemon Juice",
            "1 tbsp Chaat Masala",
            "1 tbsp Cumin Powder",
            "1 tsp Red Chili Flakes",
            "1 tbsp Ginger-Garlic Paste",
            "1 tsp Turmeric Powder",
            "Salt to taste",
            "Oil for deep frying"
        ],
        methods: [
            {
                name: "Steam & Fry (Traditional)",
                steps: [
                    "Make deep cuts in the chicken. Rub marinade into cuts. Refrigerate overnight.",
                    "Place chicken in a steamer and steam for 35-40 minutes until tender.",
                    "Let it cool completely (crucial step!).",
                    "Deep fry in hot oil for 5-7 minutes until golden and crispy."
                ]
            },
            {
                name: "Air Fryer",
                steps: [
                    "Follow the steaming step as detailed above.",
                    "Brush the steamed chicken generously with oil.",
                    "Air fry at 200°C for 15 minutes, flipping halfway through for even browning.",
                    "Sprinkle extra chaat masala before serving."
                ]
            }
        ],
        reviewsList: [
            {
                id: "cc1",
                user: "Omar K.",
                rating: 5,
                comment: "Incredible crispiness and so juicy inside!",
                date: "1 day ago"
            },
            {
                id: "cc2",
                user: "Ali H.",
                rating: 5,
                comment: "Reminds me of Food Street in Lahore. Authentic taste.",
                date: "5 days ago"
            },
            {
                id: "cc3",
                user: "Sarah J.",
                rating: 5,
                comment: "Tried the Air Fryer method, turned out great and healthier.",
                date: "1 week ago"
            }
        ]
    },
    {
        id: "kebab",
        title: "Smoked Mutton Seekh Kebab",
        description: "Juicy minced meat skewers, spiced with fresh coriander and green chilies, grilled over charcoal.",
        longDescription: [
            "The Royal Skewer. Seekh Kebabs are a gift from the Mughal kitchens. The word 'Seekh' means skewer. The magic of a good kebab lies in the fat-to-meat ratio (usually 20:80) which keeps it moist during grilling.",
            "Traditionally cooked over open charcoal fires (sigri), these kebabs absorb a smoky aroma that is impossible to replicate in a pan. The mince is kneaded almost like dough to develop a texture that holds onto the skewer without falling apart.",
            "Best enjoyed with a squeeze of lime, mint chutney, and crunchy onion rings."
        ],
        prepTime: "40 min",
        cookTime: "15 min",
        servings: 3,
        calories: 280,
        rating: 4.7,
        reviews: 340,
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=1200&q=80",
        author: {
            name: "Karim's Kitchen",
            image: "https://images.unsplash.com/photo-1556157382-97eda2d622ca?w=100&q=80"
        },
        tags: ["Mughlai", "Keto Friendly", "Appetizer"],
        ingredients: [
            "500g Minced Mutton (finely ground)",
            "1 Onion (grated and water squeezed out)",
            "4 Green Chilies, chopped",
            "1/2 cup Fresh Coriander",
            "1 tbsp Ginger-Garlic Paste",
            "1 tsp Garam Masala",
            "1 tsp Cumin Powder",
            "1 tbsp Ghee",
            "Salt to taste"
        ],
        methods: [
            {
                name: "Charcoal Grill",
                steps: [
                    "Mix all ingredients in a bowl. Knead the dough for 10 minutes (important for binding).",
                    "Refrigerate the mix for 30 minutes.",
                    "Mold meat onto metal skewers with wet hands to form long kebabs.",
                    "Grill over hot coals, rotating frequently, for 10-12 minutes until charred and cooked.",
                    "Baste with ghee/butter in the final 2 minutes."
                ]
            },
            {
                name: "Oven / Pan",
                steps: [
                    "Shape kebabs (use wooden skewers if using a pan).",
                    "Pan fry with a little oil on medium heat, turning until browned on all sides.",
                    "Smoke technique: Place a hot piece of charcoal in the pan, drop ghee on it, and cover the lid for 2 mins to infuse smoky flavor."
                ]
            }
        ],
        reviewsList: [
            {
                id: "sk1",
                user: "Vikram R.",
                rating: 5,
                comment: "Juicy and perfect texture. The kneading tip really helped.",
                date: "2 days ago"
            },
            {
                id: "sk2",
                user: "Rohan M.",
                rating: 4,
                comment: "A bit spicy but very good flavor.",
                date: "1 week ago"
            },
            {
                id: "sk3",
                user: "Neha P.",
                rating: 5,
                comment: "Great appetizer for parties. Everyone asked for the recipe.",
                date: "3 weeks ago"
            }
        ]
    }
];

export function getRecipeById(id: string): Recipe | undefined {
    return recipes.find((recipe) => recipe.id === id);
}

export function getAllRecipes(): Recipe[] {
    return recipes;
}
