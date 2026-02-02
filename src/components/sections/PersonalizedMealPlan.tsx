
"use client";
import { useState, useEffect } from "react";
import { kitsData, KitProduct } from "@/lib/kits-data";
import { Plus, RefreshCw, ShoppingBag, Clock, Flame, RotateCcw } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MEAL_TYPES = ["Breakfast", "Lunch", "Dinner"];

export default function PersonalizedMealPlan() {
    const [selectedDay, setSelectedDay] = useState("Monday");
    const [mealPlan, setMealPlan] = useState<Record<string, KitProduct[]>>({});
    const [isGenerating, setIsGenerating] = useState(false);

    // Helper to get random products
    const getRandomProducts = (count: number) => {
        const allProducts: KitProduct[] = [];
        Object.values(kitsData).forEach(cuisine => {
            allProducts.push(...cuisine.products);
        });

        const shuffled = [...allProducts].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    };

    const generatePlan = () => {
        setIsGenerating(true);
        // Simulate a delay for "AI" generation feel
        setTimeout(() => {
            const newPlan: Record<string, KitProduct[]> = {};
            DAYS.forEach(day => {
                newPlan[day] = getRandomProducts(3);
            });
            setMealPlan(newPlan);
            setIsGenerating(false);
        }, 800);
    };

    // Initial generation
    useEffect(() => {
        generatePlan();
    }, []);

    const currentMeals = mealPlan[selectedDay] || [];

    return (
        <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">
                        <span className="text-red-primary">Personal</span> meal plan
                    </h2>
                    <p className="mt-2 text-gray-500 text-lg">
                        Your weekly AI-curated menu, ready to cook.
                    </p>
                </div>

                <button
                    onClick={generatePlan}
                    disabled={isGenerating}
                    className="group flex items-center gap-2 px-6 py-3 rounded-full border-2 border-red-primary text-red-primary font-bold hover:bg-red-primary hover:text-white transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Plus className={`w-5 h-5 ${isGenerating ? 'hidden' : 'block'}`} />
                    <RotateCcw className={`w-5 h-5 ${isGenerating ? 'animate-spin block' : 'hidden'}`} />
                    {isGenerating ? "GENERATING..." : "ADD PLAN"}
                </button>
            </div>

            {/* Days Navigation */}
            <div className="flex overflow-x-auto pb-4 mb-8 gap-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
                {DAYS.map((day) => (
                    <button
                        key={day}
                        onClick={() => setSelectedDay(day)}
                        className={`flex-shrink-0 px-6 py-3 rounded-full font-medium transition-all duration-300 text-sm md:text-base ${selectedDay === day
                            ? "bg-gray-900 text-white shadow-lg scale-105"
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                            }`}
                    >
                        {day}
                    </button>
                ))}
            </div>

            {/* Meal Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative min-h-[400px]">
                {/* Loading Details Overlay */}
                {isGenerating && (
                    <div className="absolute inset-0 z-10 bg-white/60 backdrop-blur-sm flex items-center justify-center rounded-2xl">
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-12 h-12 border-4 border-red-primary border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-red-primary font-bold animate-pulse">Curating your menu...</p>
                        </div>
                    </div>
                )}

                {currentMeals.map((meal, index) => (
                    <div
                        key={`${selectedDay}-${index}`}
                        className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1"
                    >
                        {/* Meal Label tag */}
                        <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-gray-800 shadow-sm">
                            {MEAL_TYPES[index]}
                        </div>

                        {/* Image */}
                        <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                            <Image
                                src={meal.image}
                                alt={meal.title}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            <div className="flex items-center gap-2 mb-3">
                                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border ${index === 0 ? 'bg-orange-50 text-orange-600 border-orange-100' :
                                    index === 1 ? 'bg-green-50 text-green-600 border-green-100' :
                                        'bg-purple-50 text-purple-600 border-purple-100'
                                    }`}>
                                    {meal.category}
                                </span>
                                <div className="flex items-center gap-1 text-gray-400 text-xs">
                                    <Clock className="w-3 h-3" />
                                    <span>25m</span>
                                </div>
                                <div className="flex items-center gap-1 text-gray-400 text-xs">
                                    <Flame className="w-3 h-3" />
                                    <span>{meal.calories || "450"} kcal</span>
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-red-primary transition-colors">
                                {meal.title}
                            </h3>
                            <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                                {meal.brand} - {meal.description || "A delicious meal kit ready in minutes."}
                            </p>

                            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                                <span className="text-lg font-bold text-gray-900">
                                    ₹{meal.price}
                                </span>
                                <Link
                                    href={`/shop/${meal.id}`}
                                    className="flex items-center gap-2 text-sm font-bold text-red-primary hover:text-red-700 transition-colors"
                                >
                                    Get Kit <ShoppingBag className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}

                {currentMeals.length === 0 && !isGenerating && (
                    <div className="col-span-3 h-64 flex items-center justify-center text-gray-400">
                        No meals generated yet. Click "Add Plan".
                    </div>
                )}
            </div>
        </section>
    );
}
