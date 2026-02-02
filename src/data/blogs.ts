export interface BlogPost {
  slug: string;
  title: string;
  category: "Festivals" | "Health" | "Tips" | "Culture" | "Global Flavors" | "Beginners" | "Family" | "Halloween";
  date: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  readTime: string;
  relatedProductSlug?: string; // To link to a shop item
}

export const blogs: BlogPost[] = [
  {
    slug: "trending-holiday-dishes-2025",
    title: "Top Trending Holiday Dishes for 2025 - Chef-Approved & AI-Perfected",
    category: "Festivals",
    date: "Dec 5, 2025",
    excerpt: "The festive flavours everyone's talking about this year, blending tradition with modern AI-driven twists.",
    content: `
      <h2>The Future of Feasting</h2>
      <p>As we approach the holiday season of 2025, culinary trends are shifting towards a fusion of hyper-traditional recipes and modern convenience. At AnyFeast, our AI has analyzed millions of global search trends to curate the ultimate holiday menu.</p>
      
      <h3>1. The Return of Slow Cooking</h3>
      <p>Despite our fast-paced lives, there's a renewed appreciation for dishes that take time. However, with our kit, we do the 12-hour marination for you, so you just do the final hour of magic.</p>

      <h3>2. Plant-Based Centerpieces</h3>
      <p>Gone are the days when vegetarian options were safe sides. This year, expect whole roasted cauliflower makhani and jackfruit festive roasts to take center stage.</p>

      <h3>3. Global Spices in Local Classics</h3>
      <p>Think cardamom-infused maple glazes and sumac-spiced roasted potatoes. The world is getting smaller, and our plates are getting more flavorful.</p>
    `,
    image: "/blog/christmas-feast.jpg",
    author: "AnyFeast Culinary Team",
    readTime: "5 min read",
    relatedProductSlug: "1", // Butter Chicken Kit (Example)
  },
  {
    slug: "protein-packed-winter-recipes",
    title: "Protein-Packed Winter Recipes with AnyFeast",
    category: "Health",
    date: "Nov 13, 2025",
    excerpt: "Balancing health, taste, and time feels impossible? Here is the solution for your winter dietary goals.",
    content: `
      <h2>Winter Wellness</h2>
      <p>Winter often brings a craving for heavy, carb-loaded comfort foods. But staying fit doesn't mean eating boiled vegetables. Here’s how to pack protein into every warming meal.</p>
      
      <h3>Lentil Power</h3>
      <p>Our black dal kit isn't just creamy; it's a protein powerhouse. Slow-cooked for 24 hours, it provides the sustenance you need to fight the chill.</p>
      
      <h3>Lean Meats</h3>
      <p>Switching to lean cuts like chicken breast or turkey in your curries can significantly reduce calorie intake while keeping you satitated.</p>
    `,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop",
    author: "Dr. Riya Sharma, Nutritionist",
    readTime: "4 min read",
    relatedProductSlug: "2", // Tikka Masala
  },
  {
    slug: "leftovers-to-luxury",
    title: "From Leftovers to Luxury Meals: AnyFeast AI Christmas Hack",
    category: "Tips",
    date: "Dec 26, 2025",
    excerpt: "Don't let that turkey or paneer go to waste. Transform yesterday's feast into today's gourmet lunch.",
    content: `
      <h2>The Art of Reinvention</h2>
      <p>The day after Christmas is often better than the day itself. Why? Because the pressure is off, and the fridge is full. Here is how our AI suggests remixing your leftovers.</p>
      
      <h3>Leftover Curry Pies</h3>
      <p>Got leftover butter chicken? Stuff it into puff pastry sheets for an instant gourmet snack.</p>
    `,
    image: "https://images.unsplash.com/photo-1576867757603-05b134ebc379?q=80&w=1200&auto=format&fit=crop", // Food waste/preparation
    author: "Chef Arjun",
    readTime: "3 min read",
  },
  {
    slug: "story-of-sandesh",
    title: "Sweet Simplicity: The Story of Bengal’s Sandesh",
    category: "Culture",
    date: "Feb 8, 2025",
    excerpt: "A deep dive into the history of one of India's most beloved sweets and its colonial influences.",
    content: `
      <h2>A Sweet History</h2>
      <p>Sandesh is more than a sweet; it's an emotion for Bengalis. Did you know it was actually influenced by the Portuguese introduction of curdling milk? Traditionally, milk was considered sacred and never 'spoiled' to make cheese.</p>
    `,
    image: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?q=80&w=1200&auto=format&fit=crop", // Indian sweet/General
    author: "Ananya Ray",
    readTime: "6 min read",
    relatedProductSlug: "6", // Brownie Mix (closest dessert)
  },
  {
    slug: "karwa-chauth-2025",
    title: "Celebrate Karwa Chauth 2025 with AnyFeast",
    category: "Festivals",
    date: "Sep 14, 2025",
    excerpt: "Prepare a heartfelt meal for your loved ones without spending the entire day in the kitchen fasting.",
    content: `
      <h2>Fasting and Feasting</h2>
      <p>Karwa Chauth is a beautiful tradition, but cooking a grand meal while fasting is exhausting. This year, let AnyFeast handle the prep.</p>
    `,
    image: "https://images.unsplash.com/photo-1621886124701-724e8835560b?q=80&w=1200&auto=format&fit=crop", // Mehndi/Festival
    author: "AnyFeast Team",
    readTime: "3 min read",
  },
  {
    slug: "clean-eating-simple",
    title: "Clean Eating Made Simple with AnyFeast AI Recipe Kit",
    category: "Health",
    date: "Feb 25, 2025",
    excerpt: "No processed junk, just honest ingredients. See how we source our farm-fresh produce.",
    content: `
      <h2>What is Clean Eating?</h2>
      <p>It’s simple: eat whole foods. Avoid processed items. At AnyFeast, we wash, chop, and pack farm-fresh vegetables directly to your box.</p>
    `,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1200&auto=format&fit=crop", // Salad/Healthy
    author: "AnyFeast Team",
    readTime: "4 min read",
    relatedProductSlug: "5", // Stir-fry
  },
  {
    slug: "flavours-of-world",
    title: "Explore the Flavours of the World, Made in India",
    category: "Global Flavors",
    date: "Nov 12, 2025",
    excerpt: "From Thai curries to Mexican tacos, bringing global authentic tastes to Indian kitchens.",
    content: `
      <h2>The World on Your Plate</h2>
      <p>Traveling might not always be possible, but eating like a local is. Our chefs have traveled to Bangkok, Mexico City, and Rome to crack the authentic codes of global cuisine.</p>
    `,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop", // Diverse food
    author: "Chef Michael",
    readTime: "5 min read",
    relatedProductSlug: "7", // Thai Curry Paste
  },
  {
    slug: "beginner-kitchen",
    title: "Beginner in the Kitchen? Cooking Made Stress-Free",
    category: "Beginners",
    date: "Apr 28, 2025",
    excerpt: "Scared of burning the onions? Our step-by-step guides and pre-portioned kits make you a pro instantly.",
    content: `
      <h2>Cooking 101</h2>
      <p>Everyone starts somewhere. The biggest barrier is the fear of failure. Our kits remove that variable by giving you exactly what you need.</p>
    `,
    image: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=1200&auto=format&fit=crop", // Chopping/Cooking
    author: "Rohan Das",
    readTime: "3 min read",
  },
  {
    slug: "kid-friendly-meals",
    title: "Kid-Friendly, Parent-Approved: Family Meals",
    category: "Family",
    date: "Apr 10, 2025",
    excerpt: "Recipes that will make your picky eaters ask for seconds. Hidden veggies included!",
    content: `
      <h2>The Broccoli Battle</h2>
      <p>We know the struggle. That's why our 'Mac & Cheese' kit actually contains undetected pureed carrots. They get the taste, you get the peace of mind.</p>
    `,
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=1200&auto=format&fit=crop", // Pasta/Family
    author: "Mom & Chef Sarah",
    readTime: "4 min read",
    relatedProductSlug: "4", // Pasta Bundle
  },
  {
    slug: "spider-deviled-eggs",
    title: "Spider Deviled Eggs: A Spooky Halloween Appetizer",
    category: "Halloween",
    date: "June 6, 2025",
    excerpt: "The perfect spooky snack for your Halloween party. Fun to make and delicious to eat.",
    content: `
      <h2>Spooky Snacks</h2>
      <p>Use black olives to create creepy crawly spiders on top of classic deviled eggs. A hit at every party!</p>
      
      <h3>Ingredients Needed</h3>
      <ul>
        <li>Eggs</li>
        <li>Mayonnaise</li>
        <li>Mustard</li>
        <li>Black Olives</li>
      </ul>
    `,
    image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?q=80&w=1200&auto=format&fit=crop", // Halloween food
    author: "AnyFeast Team",
    readTime: "2 min read",
  },
];
