export interface Occasion {
    slug: string;
    title: string;
    description: string;
    imageKeyword: string;
    heroImage: string;
    colorTheme?: string;
}

export const occasions: Record<string, Occasion> = {
    eid: {
        slug: "eid",
        title: "Eid Mubarak",
        description: "Celebrate Eid with a grand home-cooked feast. From aromatic biryanis to sweet sheer khurma, get everything you need to create a memorable gathering.",
        imageKeyword: "biryani",
        heroImage: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1200&auto=format&fit=crop", // Biryani/Eid vibes
    },
    diwali: {
        slug: "diwali",
        title: "Festival of Lights",
        description: "Light up your home and your kitchen this Diwali. Create traditional sweets and savory snacks with our pre-portioned festive kits.",
        imageKeyword: "diwali",
        heroImage: "/occasions/diwali.png",
    },
    christmas: {
        slug: "christmas",
        title: "Merry Christmas",
        description: "Roast dinners, plum cakes, and holiday cheer. We bring the magic of Christmas cooking to your kitchen, without the shopping stress.",
        imageKeyword: "christmas-dinner",
        heroImage: "/occasions/christmas.png",
    },
    winter: {
        slug: "winter",
        title: "Winter Comforts",
        description: "Warm soups, hearty stews, and hot cocoa. Embrace the chill with our comforting winter recipe collection.",
        imageKeyword: "winter-food",
        heroImage: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop", // Soup/Winter
    },
    summer: {
        slug: "summer",
        title: "Summer Grilling",
        description: "Fire up the grill! Fresh salads, marinated skewers, and cool drinks for the perfect backyard barbecue.",
        imageKeyword: "summer-food",
        heroImage: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1200&auto=format&fit=crop", // BBQ/Summer
    },
};

export const getOccasion = (slug: string) => occasions[slug];
