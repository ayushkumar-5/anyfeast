"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, SlidersHorizontal, ChevronDown, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import RecipeCard from "@/components/RecipeCard";
import { recipes } from "@/data/recipes";
import { motion } from "framer-motion";

const categories = ["Breakfast", "Lunch", "Dinner", "Snack"];
const diets = ["Veg", "Non-Veg", "Vegan"];

export default function RecipesPage() {
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [activeDiets, setActiveDiets] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [maxTime, setMaxTime] = useState(60);

    // Filter Logic
    const filteredRecipes = recipes.filter((recipe) => {
        // Search
        const matchesSearch = recipe.title
            .toLowerCase()
            .includes(searchQuery.toLowerCase());

        // Category
        const matchesCategory = activeCategory
            ? recipe.category === activeCategory
            : true;

        // Diet (if any selected, match one of them)
        const matchesDiet =
            activeDiets.length > 0 ? activeDiets.includes(recipe.diet) : true;

        // Time
        const matchesTime = recipe.time <= maxTime;

        return matchesSearch && matchesCategory && matchesDiet && matchesTime;
    });

    const toggleDiet = (diet: string) => {
        setActiveDiets((prev) =>
            prev.includes(diet)
                ? prev.filter((d) => d !== diet)
                : [...prev, diet]
        );
    };

    return (
        <main className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            {/* Hero Section */}
            <section className="relative bg-[#F54748] py-20 px-4 sm:px-6 lg:px-8 text-center text-white overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/food.png')] opacity-10"></div>
                <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl sm:text-5xl font-serif font-bold"
                    >
                        Explore Recipes for the Whole Family
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg sm:text-xl opacity-90"
                    >
                        From quick school lunches to Sunday feasts.
                    </motion.p>

                    {/* Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="relative max-w-xl mx-auto mt-8"
                    >
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search specifically (e.g. 'Pasta')"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 rounded-full text-gray-900 shadow-xl focus:outline-none focus:ring-4 focus:ring-yellow-400/50 transition-shadow"
                            />
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Main Content */}
            <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <div className="flex flex-col lg:flex-row gap-10">

                    {/* Sidebar Filters (Desktop) */}
                    <aside className="hidden lg:block w-64 shrink-0 space-y-8 h-fit sticky top-24">
                        {/* Category Filter */}
                        <div>
                            <h3 className="font-bold text-lg mb-4 text-[#2E2E2E]">Categories</h3>
                            <ul className="space-y-2">
                                <li
                                    className={`cursor-pointer px-4 py-2 rounded-lg transition-colors ${activeCategory === null ? 'bg-[#F54748]/10 text-[#F54748] font-semibold' : 'text-gray-600 hover:bg-gray-100'}`}
                                    onClick={() => setActiveCategory(null)}
                                >
                                    All Recipes
                                </li>
                                {categories.map(cat => (
                                    <li
                                        key={cat}
                                        className={`cursor-pointer px-4 py-2 rounded-lg transition-colors ${activeCategory === cat ? 'bg-[#F54748]/10 text-[#F54748] font-semibold' : 'text-gray-600 hover:bg-gray-100'}`}
                                        onClick={() => setActiveCategory(cat)}
                                    >
                                        {cat}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Diet Filter */}
                        <div>
                            <h3 className="font-bold text-lg mb-4 text-[#2E2E2E]">Dietary Preference</h3>
                            <div className="space-y-3">
                                {diets.map(diet => (
                                    <label key={diet} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${activeDiets.includes(diet) ? 'bg-[#F54748] border-[#F54748]' : 'border-gray-300 group-hover:border-[#F54748]'}`}>
                                            {activeDiets.includes(diet) && <Check className="w-3.5 h-3.5 text-white" />}
                                        </div>
                                        <input
                                            type="checkbox"
                                            className="hidden"
                                            checked={activeDiets.includes(diet)}
                                            onChange={() => toggleDiet(diet)}
                                        />
                                        <span className="text-gray-600 font-medium group-hover:text-[#F54748] transition-colors">{diet}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Time Filter */}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-lg text-[#2E2E2E]">Max Prep Time</h3>
                                <span className="text-sm font-semibold text-[#F54748]">{maxTime} min</span>
                            </div>
                            <input
                                type="range"
                                min="10"
                                max="60"
                                step="5"
                                value={maxTime}
                                onChange={(e) => setMaxTime(parseInt(e.target.value))}
                                className="w-full accent-[#F54748] h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                            <div className="flex justify-between text-xs text-gray-400 mt-2">
                                <span>10m</span>
                                <span>60m+</span>
                            </div>
                        </div>
                    </aside>

                    {/* Mobile Filter Toggle (Visible only on mobile) */}
                    <div className="lg:hidden mb-6">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm font-semibold text-gray-700 w-full justify-between">
                            <span className="flex items-center gap-2"><SlidersHorizontal className="w-4 h-4" /> Filters</span>
                            <ChevronDown className="w-4 h-4" />
                        </button>
                        {/* Note: In a real implementation, this would open a modal/sheet. For prototype simplicity, we stick to the grid mostly. */}
                    </div>

                    {/* Recipe Grid */}
                    <div className="flex-1">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-[#2E2E2E]">{activeCategory || "All Recipes"}</h2>
                            <span className="text-gray-500 text-sm">{filteredRecipes.length} results</span>
                        </div>

                        {filteredRecipes.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredRecipes.map((recipe, index) => (
                                    <motion.div
                                        key={recipe.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <RecipeCard recipe={recipe} />
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20">
                                <p className="text-gray-500 text-lg">No recipes found matching your filters.</p>
                                <button
                                    onClick={() => { setActiveCategory(null); setActiveDiets([]); setSearchQuery(""); setMaxTime(60); }}
                                    className="mt-4 text-[#F54748] font-bold hover:underline"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
