
export interface Comment {
    id: string;
    user: string;
    avatar: string;
    text: string;
    timestamp: string;
}

export interface Post {
    id: string;
    user: string;
    userAvatar: string;
    timestamp: string;
    image: string;
    caption: string;
    likes: number;
    comments: Comment[];
}

export interface Community {
    id: string;
    title: string;
    description: string;
    coverImage: string;
    image: string; // Thumbnail/Card image
    memberCount: number;
    kitSlug: string; // Link to the product kit
    kitName: string;
    posts: Post[];
    trendingRecipes: { title: string; image: string; id: string }[];
    topChefs: { name: string; avatar: string; likes: number }[];
    members: string[]; // Avatar URLs
}

export const communities: Community[] = [
    {
        id: "summer-hits",
        title: "Summer Hits ☀️",
        description: "The hottest recipes for the hottest days. Share your fresh salads, grills, and cool drinks.",
        coverImage: "https://images.unsplash.com/photo-1529566652340-2c41a1eb6d93?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=600&auto=format&fit=crop",
        memberCount: 12450,
        kitSlug: "greek-salad", // Mapping to existing products in kits-data.ts if possible
        kitName: "Greek Salad Ki",
        members: [
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&fit=crop&crop=faces",
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=64&h=64&fit=crop&crop=faces",
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=faces"
        ],
        posts: [
            {
                id: "p1",
                user: "Sarah Jenkins",
                userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=faces",
                timestamp: "2 hours ago",
                image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
                caption: "Made this Greek Salad using the AnyFeast kit! The feta was so fresh. 🥗 #SummerVibes #AnyFeast",
                likes: 45,
                comments: []
            },
            {
                id: "p2",
                user: "Mike Chen",
                userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=faces",
                timestamp: "5 hours ago",
                image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
                caption: "Pizza night with the fam. The crust came out perfect thanks to the kit instructions.",
                likes: 89,
                comments: []
            }
        ],
        trendingRecipes: [
            { title: "Watermelon Feta Salad", image: "https://images.unsplash.com/photo-1582282577909-50eb8e27b102?w=100", id: "r1" },
            { title: "Grilled Peach Burrata", image: "https://images.unsplash.com/photo-1529312266912-b33cf6227e24?w=100", id: "r2" },
        ],
        topChefs: [
            { name: "Jessica L.", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=64", likes: 1205 },
            { name: "David K.", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64", likes: 980 },
        ]
    },
    {
        id: "vegetarian-recipes",
        title: "Vegetarian Recipes",
        description: "Green, clean, and delicious. Join us for the best plant-based meals from around the world.",
        coverImage: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1600&auto=format&fit=crop",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1600&auto=format&fit=crop",
        memberCount: 8900,
        kitSlug: "palak-paneer-kit",
        kitName: "Palak Paneer Kit",
        members: [
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=faces",
            "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=64&h=64&fit=crop&crop=faces"
        ],
        posts: [
            {
                id: "p3",
                user: "Anita Roy",
                userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&h=64&fit=crop&crop=faces",
                timestamp: "1 day ago",
                image: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?w=800&q=80",
                caption: "Palak Paneer turned out amazing! Usually I struggle with the spinach consistency but the kit made it easy.",
                likes: 120,
                comments: []
            }
        ],
        trendingRecipes: [
            { title: "Mushroom Risotto", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=100", id: "risotto-mushroom" },
        ],
        topChefs: [
            { name: "Priya M.", avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=64", likes: 850 },
        ]
    },
    {
        id: "gut-microbiome",
        title: "Gut Microbiome Care",
        description: "Fermented foods and high fiber recipes to keep your gut happy and healthy.",
        coverImage: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=1600&auto=format&fit=crop",
        image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?q=80&w=600&auto=format&fit=crop",
        memberCount: 5400,
        kitSlug: "kimchi-jjigae",
        kitName: "Kimchi Jjigae Kit",
        members: [
            "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=64&h=64&fit=crop&crop=faces",
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=64&h=64&fit=crop&crop=faces",
        ],
        posts: [],
        trendingRecipes: [],
        topChefs: []
    },
    {
        id: "family-meals",
        title: "Meals for the Family",
        description: "Kid-friendly, bulk-cooking, and nutritious meals that the whole family will love.",
        coverImage: "https://images.unsplash.com/photo-1628191011993-43508d53bb52?q=80&w=1600&auto=format&fit=crop",
        image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=600&auto=format&fit=crop",
        memberCount: 22000,
        kitSlug: "butter-chicken-kit",
        kitName: "Butter Chicken Kit",
        members: [
            "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=faces"
        ],
        posts: [],
        trendingRecipes: [],
        topChefs: []
    }
];

export const getCommunity = (id: string) => communities.find(c => c.id === id);
