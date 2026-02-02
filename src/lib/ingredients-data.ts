
export interface Ingredient {
    id: string;
    name: string;
    price: number;
    image: string;
    weight: string;
    description: string;
    category: string;
}

export interface CuisineIngredients {
    name: string;
    description: string;
    ingredients: Ingredient[];
}

export const ingredientsData: Record<string, CuisineIngredients> = {
    indian: {
        name: "Indian",
        description: "Essential spices and staples for authentic Indian cooking.",
        ingredients: [
            { id: "basmati-rice", name: "Royal Basmati Rice", price: 299, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80", weight: "1kg", description: "Extra long grain aromatic rice", category: "Grains" },
            { id: "kashmiri-chili", name: "Kashmiri Chili Powder", price: 149, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80", weight: "100g", description: "Vibrant red color with mild heat", category: "Spices" },
            { id: "garam-masala", name: "Garam Masala Blend", price: 199, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80", weight: "100g", description: "Aromatic blend of warming spices", category: "Spices" },
            { id: "turmeric", name: "Organic Turmeric Powder", price: 99, image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&q=80", weight: "200g", description: "High curcumin content", category: "Spices" },
            { id: "ghee", name: "Pure Cow Ghee", price: 599, image: "https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?w=500&q=80", weight: "500ml", description: "Traditional clarified butter", category: "Essentials" },
        ]
    },
    italian: {
        name: "Italian",
        description: "Authentic ingredients for the perfect pasta and pizza.",
        ingredients: [
            { id: "arborio-rice", name: "Arborio Rice", price: 399, image: "https://images.unsplash.com/photo-1626844131082-256783844137?w=500&q=80", weight: "500g", description: "Perfect meant for creamy risotto", category: "Grains" },
            { id: "olive-oil", name: "Extra Virgin Olive Oil", price: 899, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80", weight: "500ml", description: "Cold pressed from Tuscany", category: "Oils" },
            { id: "parmesan", name: "Parmigiano Reggiano", price: 699, image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=500&q=80", weight: "200g", description: "Aged 24 months", category: "Cheese" },
            { id: "balsamic", name: "Balsamic Vinegar", price: 499, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=80", weight: "250ml", description: "Aged in wooden barrels", category: "Vinegar" },
        ]
    },
    mexican: {
        name: "Mexican",
        description: "Bold flavors for tacos, burritos, and more.",
        ingredients: [
            { id: "chipotle", name: "Chipotle Peppers in Adobo", price: 249, image: "https://images.unsplash.com/photo-1588137372308-15f75323a675?w=500&q=80", weight: "200g", description: "Smoky and spicy", category: "Peppers" },
            { id: "masa-harina", name: "Masa Harina", price: 299, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&q=80", weight: "1kg", description: "Corn flour for tortillas", category: "Flour" },
            { id: "black-beans", name: "Organic Black Beans", price: 149, image: "https://images.unsplash.com/photo-1551462147-37885acc36f1?w=500&q=80", weight: "400g", description: "Rich and creamy", category: "Beans" },
        ]
    },
    korean: {
        name: "Korean",
        description: "Staples for K-BBQ, stews, and kimchi.",
        ingredients: [
            { id: "gochujang", name: "Gochujang Paste", price: 349, image: "https://images.unsplash.com/photo-1652265541147-560e6464aaf3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", weight: "500g", description: "Savory, sweet, and spicy fermented condiment", category: "Condiments" },
            { id: "gochugaru", name: "Gochugaru (Chili Flakes)", price: 299, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80", weight: "200g", description: "Coarse hot pepper flakes", category: "Spices" },
            { id: "sesame-oil", name: "Toasted Sesame Oil", price: 399, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80", weight: "300ml", description: "Nutty and aromatic", category: "Oils" },
        ]
    },
    thai: {
        name: "Thai",
        description: "Essential ingredients for balancing sweet, sour, salty, and spicy.",
        ingredients: [
            { id: "fish-sauce", name: "Premium Fish Sauce", price: 199, image: "https://images.unsplash.com/photo-1534939561126-855f86b12858?w=500&q=80", weight: "300ml", description: "Umami-rich essential", category: "Sauces" },
            { id: "coconut-milk", name: "Coconut Milk", price: 99, image: "https://images.unsplash.com/photo-1548842145-6cb3676527ba?w=500&q=80", weight: "400ml", description: "Creamy base for curries", category: "Essentials" },
            { id: "red-curry-paste", name: "Red Curry Paste", price: 149, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80", weight: "100g", description: "Authentic spice blend", category: "Pastes" },
        ]
    },
    greek: {
        name: "Greek",
        description: "Mediterranean staples for fresh and healthy meals.",
        ingredients: [
            { id: "feta", name: "Greek Feta Cheese", price: 399, image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&q=80", weight: "200g", description: "Tangy and crumbly", category: "Cheese" },
            { id: "kalamata", name: "Kalamata Olives", price: 299, image: "https://images.unsplash.com/photo-1588137372308-15f75323a675?w=500&q=80", weight: "300g", description: "Rich purple olives", category: "Olives" },
            { id: "oregano", name: "Dried Oregano", price: 99, image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&q=80", weight: "50g", description: "Wild gathered", category: "Herbs" },
        ]
    },
    french: {
        name: "French",
        description: "Gourmet ingredients for classic French cuisine.",
        ingredients: [
            { id: "dijon", name: "Dijon Mustard", price: 249, image: "https://images.unsplash.com/photo-1518116565147-3dc679eb42b7?w=500&q=80", weight: "200g", description: "Smooth and sharp", category: "Condiments" },
            { id: "herbs-de-provence", name: "Herbs de Provence", price: 199, image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&q=80", weight: "50g", description: "Classic herb blend", category: "Herbs" },
            { id: "fleur-de-sel", name: "Fleur de Sel", price: 399, image: "https://images.unsplash.com/photo-1518116565147-3dc679eb42b7?w=500&q=80", weight: "100g", description: "Hand-harvested sea salt", category: "Salt" },
        ]
    },
    spanish: {
        name: "Spanish",
        description: "The heart of tapas and paella.",
        ingredients: [
            { id: "saffron", name: "Spanish Saffron", price: 899, image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=500&q=80", weight: "1g", description: "Premium threads", category: "Spices" },
            { id: "chorizo", name: "Chorizo Sausage", price: 499, image: "https://images.unsplash.com/photo-1529006557810-274b9b2eb785?w=500&q=80", weight: "200g", description: "Cured and smoky", category: "Meat" },
            { id: "smoked-paprika", name: "Smoked Paprika (Pimenton)", price: 249, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80", weight: "100g", description: "Sweet and smoky", category: "Spices" },
        ]
    },
    vietnamese: {
        name: "Vietnamese",
        description: "Fresh herbs and savory sauces.",
        ingredients: [
            { id: "rice-paper", name: "Rice Paper Wrappers", price: 199, image: "https://images.unsplash.com/photo-1548326028-2919216f2bf9?w=500&q=80", weight: "300g", description: "For summer rolls", category: "Essentials" },
            { id: "hoisin", name: "Hoisin Sauce", price: 149, image: "https://images.unsplash.com/photo-1582234372551-2856bb75c747?w=500&q=80", weight: "250ml", description: "Sweet and savory dip", category: "Sauces" },
            { id: "rice-vermicelli", name: "Rice Vermicelli", price: 129, image: "https://images.unsplash.com/photo-1552611052-33e04de081de?w=500&q=80", weight: "400g", description: "Thin rice noodles", category: "Noodles" },
        ]
    },
    lebanese: {
        name: "Lebanese",
        description: "Fresh, healthy ingredients from the Levant.",
        ingredients: [
            { id: "tahini", name: "Sesame Tahini", price: 349, image: "https://images.unsplash.com/photo-1541529086526-db283c563270?w=500&q=80", weight: "300g", description: "Creamy sesame paste", category: "Essentials" },
            { id: "zaatar", name: "Za'atar Spice Mix", price: 199, image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&q=80", weight: "100g", description: "Thyme and sumac blend", category: "Spices" },
            { id: "bulgur", name: "Fine Bulgur Wheat", price: 149, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80", weight: "500g", description: "For tabbouleh", category: "Grains" },
        ]
    },
    moroccan: {
        name: "Moroccan",
        description: "North African flavors for tagines and more.",
        ingredients: [
            { id: "couscous", name: "Moroccan Couscous", price: 199, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&q=80", weight: "500g", description: "Quick cooking semolina", category: "Grains" },
            { id: "ras-el-hanout", name: "Ras el Hanout", price: 249, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80", weight: "100g", description: "Complex spice blend", category: "Spices" },
            { id: "preserved-lemon", name: "Preserved Lemons", price: 349, image: "https://images.unsplash.com/photo-1588137372308-15f75323a675?w=500&q=80", weight: "300g", description: "Salty and tangy", category: "Condiments" },
        ]
    },
    sichuan: {
        name: "Sichuan",
        description: "Bold, spicy, and numbing flavors.",
        ingredients: [
            { id: "sichuan-peppercorns", name: "Sichuan Peppercorns", price: 299, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80", weight: "100g", description: "Mala numbing spice", category: "Spices" },
            { id: "doubanjiang", name: "Doubanjiang (Chili Bean Paste)", price: 199, image: "https://images.unsplash.com/photo-1582234372551-2856bb75c747?w=500&q=80", weight: "300g", description: "Soul of Sichuan cooking", category: "Pastes" },
            { id: "chili-oil", name: "Sichuan Chili Oil", price: 249, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80", weight: "200ml", description: "Crispy chili bits", category: "Oils" },
        ]
    }
};
