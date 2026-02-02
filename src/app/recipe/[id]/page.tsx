"use client";

import { useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    Clock,
    Flame,
    Users,
    Star,
    ChefHat,
    Check,
    ShoppingCart,
    ArrowLeft
} from "lucide-react";
import { getRecipeById } from "@/lib/recipe-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";

export default function RecipeDetailPage() {
    const params = useParams();
    const router = useRouter();
    const id = params?.id as string;
    const recipe = getRecipeById(id);

    const [activeMethod, setActiveMethod] = useState(0);
    const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);

    if (!recipe) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900">Recipe Not Found</h1>
                    <button
                        onClick={() => router.back()}
                        className="mt-4 text-red-primary hover:underline"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    const toggleIngredient = (ingredient: string) => {
        if (checkedIngredients.includes(ingredient)) {
            setCheckedIngredients(checkedIngredients.filter(i => i !== ingredient));
        } else {
            setCheckedIngredients([...checkedIngredients, ingredient]);
        }
    };

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] w-full mt-20">
                <Image
                    src={recipe.image}
                    alt={recipe.title}
                    fill
                    className="object-cover brightness-75"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                <div className="absolute inset-0 flex flex-col justify-end pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                    <button
                        onClick={() => router.back()}
                        className="flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors w-fit group"
                    >
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        Back to Menu
                    </button>

                    <div className="flex items-center gap-2 mb-4">
                        <span className="bg-red-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                            {recipe.tags[0]}
                        </span>
                        <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-medium">
                            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                            {recipe.rating} ({recipe.reviews} reviews)
                        </div>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif leading-tight max-w-4xl">
                        {recipe.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-6 sm:gap-10 text-white/90">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full border-2 border-white/30 overflow-hidden relative">
                                <Image src={recipe.author.image} alt={recipe.author.name} fill className="object-cover" />
                            </div>
                            <div>
                                <p className="text-xs text-white/60 uppercase tracking-wider font-semibold">Created by</p>
                                <p className="font-medium">{recipe.author.name}</p>
                            </div>
                        </div>

                        <div className="h-8 w-px bg-white/20 hidden sm:block" />

                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-red-400" />
                            <div>
                                <p className="text-xs text-white/60 uppercase tracking-wider font-semibold">Prep Time</p>
                                <p className="font-medium">{recipe.prepTime}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <Flame className="w-5 h-5 text-orange-400" />
                            <div>
                                <p className="text-xs text-white/60 uppercase tracking-wider font-semibold">Calories</p>
                                <p className="font-medium">{recipe.calories} kcal</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <Users className="w-5 h-5 text-blue-400" />
                            <div>
                                <p className="text-xs text-white/60 uppercase tracking-wider font-semibold">Servings</p>
                                <p className="font-medium">{recipe.servings} pp</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

                    {/* Left Column: Content & Instructions */}
                    <div className="lg:col-span-8">
                        {/* Story */}
                        <div className="prose prose-lg max-w-none text-gray-600 mb-12">
                            <div className="flex items-center gap-2 mb-4">
                                <ChefHat className="w-6 h-6 text-red-primary" />
                                <h3 className="text-xl font-bold text-gray-900 m-0">The Story</h3>
                            </div>
                            {recipe.longDescription.map((paragraph, idx) => (
                                <p key={idx} className="mb-4 leading-relaxed">{paragraph}</p>
                            ))}
                        </div>

                        {/* Cooking Methods */}
                        <div className="mb-16 scroll-mt-24" id="instructions">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 font-serif">Choose Your Method</h3>

                            {/* Tabs */}
                            <div className="flex flex-wrap gap-2 mb-8 bg-gray-50 p-2 rounded-xl">
                                {recipe.methods.map((method, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveMethod(idx)}
                                        className={`
                      relative px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 z-10
                      ${activeMethod === idx ? 'text-white' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/50'}
                    `}
                                    >
                                        {activeMethod === idx && (
                                            <motion.div
                                                layoutId="activeMethodTab"
                                                className="absolute inset-0 bg-red-primary rounded-lg shadow-md -z-10"
                                                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                            />
                                        )}
                                        {method.name}
                                    </button>
                                ))}
                            </div>

                            {/* Steps */}
                            <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeMethod}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <h4 className="font-bold text-lg mb-6 flex items-center gap-2">
                                            <span className="w-8 h-8 rounded-full bg-red-50 text-red-primary flex items-center justify-center text-sm">
                                                {activeMethod + 1}
                                            </span>
                                            Instructions for {recipe.methods[activeMethod].name}
                                        </h4>

                                        <ol className="space-y-6">
                                            {recipe.methods[activeMethod].steps.map((step, idx) => (
                                                <li key={idx} className="flex gap-4">
                                                    <span className="font-bold text-gray-400 font-mono text-lg">{String(idx + 1).padStart(2, '0')}</span>
                                                    <p className="text-gray-700 leading-relaxed text-lg">{step}</p>
                                                </li>
                                            ))}
                                        </ol>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Reviews Preview */}
                        <div className="pt-8 border-t border-gray-100">
                            <h3 className="text-2xl font-bold text-gray-900 mb-6 font-serif">Reviews & Ratings</h3>
                            <div className="space-y-6">
                                {recipe.reviewsList.map((review) => (
                                    <div key={review.id} className="bg-gray-50 rounded-xl p-6">
                                        <div className="flex justify-between items-start mb-2">
                                            <h5 className="font-bold text-gray-900">{review.user}</h5>
                                            <span className="text-xs text-gray-400">{review.date}</span>
                                        </div>
                                        <div className="flex text-yellow-400 mb-3">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`} />
                                            ))}
                                        </div>
                                        <p className="text-gray-600 text-sm">{review.comment}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sticky Ingredients */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="sticky top-28 space-y-8">

                            {/* Ingredients List */}
                            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8">
                                <h3 className="font-bold text-xl mb-6 font-serif">Ingredients</h3>
                                <ul className="space-y-3">
                                    {recipe.ingredients.map((item, idx) => {
                                        const isChecked = checkedIngredients.includes(item);
                                        return (
                                            <li
                                                key={idx}
                                                className={`
                          flex items-start gap-3 p-2 rounded-lg transition-colors cursor-pointer select-none group
                          ${isChecked ? 'bg-gray-50' : 'hover:bg-gray-50'}
                        `}
                                                onClick={() => toggleIngredient(item)}
                                            >
                                                <div className={`
                          w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-colors
                          ${isChecked ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 group-hover:border-gray-400'}
                        `}>
                                                    {isChecked && <Check className="w-3.5 h-3.5" />}
                                                </div>
                                                <span className={`text-sm ${isChecked ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                                                    {item}
                                                </span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* Add to Cart Widget */}
                            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                                <h3 className="text-xl font-bold mb-2">Cook this tonight!</h3>
                                <p className="text-gray-400 text-sm mb-6">Get all {recipe.ingredients.length} fresh ingredients delivered.</p>

                                <div className="flex items-center justify-between mb-6 pb-6 border-b border-white/10">
                                    <span className="text-sm text-gray-400">Total Price</span>
                                    <span className="text-2xl font-bold text-white">₹399</span>
                                </div>

                                <button className="w-full py-3.5 rounded-full bg-red-primary text-white font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition-colors shadow-lg active:scale-95 transition-transform">
                                    <ShoppingCart className="w-5 h-5" />
                                    Add Kit to Cart
                                </button>

                                <p className="text-center text-[10px] text-gray-500 mt-4">
                                    Free delivery on orders over ₹499
                                </p>
                            </div>

                        </div>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}
