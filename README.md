# AnyFeast 🍲

**AnyFeast** is a next-generation food/tech platform that combines personalized AI meal planning with a curated marketplace of global recipe kits. It helps users discover, cook, and share authentic meals from around the world.

**FIGMA DESIGN LINK**: https://www.figma.com/design/zH8UfAZkEhXDHcQJi0dHH7/anyfeast?node-id=0-1&t=WFS343n16yZZbGKy-1


<img width="1248" height="711" alt="Screenshot 2026-02-02 at 1 03 00 PM" src="https://github.com/user-attachments/assets/b4824d63-9700-4456-ac0e-299fe6d9f6aa" />

## 🚀 Key Features

### 🤖 AI Sous-Chef
- **Smart Personalization**: Generates weekly meal plans based on your taste, dietary goals, and schedule.
- **Zero-Waste Cooking**: Suggests recipes based on ingredients you already have.
- **Shopping List Generation**: Automatically creates shopping lists from your meal plan.

### 🍱 Global Recipe Kits
- **Shop by Cuisine**: Explore authentic kits from Indian (Butter Chicken, Biryani), Italian (Carbonara, Risotto), Korean (Bibimbap), and more.
- **Curated Quality**: Partnered with top chefs and authentic brands.

### 🌍 Community Social Hub
- **Discover Communities**: Join groups like "Summer Hits", "Vegetarian Recipes", or "Gut Microbiome Care".
- **Social Feed**: Share photos of your creations, like posts, and interact with other home cooks.
- **Top Chefs Leaderboard**: See who's cooking up a storm in the community.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Font**: Google Fonts (Poppins & Playfair Display)

## 🏃‍♂️ Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/anyfeast.git
    cd anyfeast
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    # or
    bun install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open your browser:**
    Navigate to [http://localhost:3000](http://localhost:3000) to see the app in action.

## 📂 Project Structure

- `src/app`: Application routes and pages.
    - `page.tsx`: Main homepage combining all sections.
    - `community/[id]`: Dynamic community feed pages.
    - `kits/[slug]`: Product/Kit listing pages.
- `src/components/sections`: Reusable sections for the homepage (Hero, AIChef, SpecialOffers, etc.).
- `src/data`: Mock data for products (`products.ts`), communities (`communities.ts`), and recipes (`recipes.ts`).
- `src/lib`: Utility functions and static data definitions.

## 🔮 Roadmap

- [ ] User Authentication (Sign In/Sign Up)
- [ ] Real-time Shopping Cart & Checkout
- [ ] Backend Integration for AI Meal Generation
- [ ] User Profile & Dashboard
- [ ] Expanded Recipe Blog

---

© 2026 AnyFeast™. All rights reserved.
