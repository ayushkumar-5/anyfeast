"use client";

import { useMealPlan } from "@/context/MealPlanContext";
import { calculateMealPlan, MealItem, VEG, NON_VEG, VEGAN } from "@/lib/meal-logic";
import { motion } from "framer-motion";
import { Check, ShoppingBag, RefreshCcw, Flame, Droplets, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";

interface PlanResult {
    bmr: number;
    tdee: number;
    dailyCalories: number;
    menu: MealItem[];
    macros: { p: number; c: number; f: number };
    targetDate: string;
}

function getSourceArrayByDiet(dietType: string): MealItem[] {
    const diet = (dietType || "").toLowerCase();
    if (diet.includes("non")) return NON_VEG;
    if (diet.includes("vegan")) return VEGAN;
    return VEG;
}

export default function ResultPage() {
    const { state } = useMealPlan();
    const router = useRouter();
    const [plan, setPlan] = useState<PlanResult | null>(null);
    const [loading, setLoading] = useState(true);
    const confettiPlayed = useRef(false);

    useEffect(() => {
        const loadPlan = () => {
            // 1. If state.currentWeight exists: run calculateMealPlan(state)
            if (state.currentWeight !== "" && state.currentWeight !== undefined) {
                const result = calculateMealPlan(state);
                setPlan(result);
                setLoading(false);
                return;
            }

            // 2. Refresh / no context: try localStorage
            if (typeof window !== "undefined") {
                const saved = localStorage.getItem("anyfeast_plan");
                if (saved) {
                    try {
                        setPlan(JSON.parse(saved) as PlanResult);
                        setLoading(false);
                        return;
                    } catch {
                        // invalid JSON
                    }
                }
            }

            // 3. Both failed -> redirect to wizard
            setLoading(false);
            router.push("/generate-meal-plan/setup");
        };

        loadPlan();
    }, [state.currentWeight, router]);

    // Confetti explosion on mount when plan is ready
    useEffect(() => {
        if (!plan || confettiPlayed.current || typeof document === "undefined") return;
        confettiPlayed.current = true;
        const root = document.getElementById("confetti-root");
        if (!root) return;
        const colors = ["#F54748", "#FF7E5F", "#fbbf24", "#22c55e", "#3b82f6"];
        for (let i = 0; i < 50; i++) {
            const el = document.createElement("div");
            el.className = "confetti-piece";
            el.style.setProperty("--x", `${Math.random() * 100 - 50}vw`);
            el.style.setProperty("--delay", `${Math.random() * 0.5}s`);
            el.style.setProperty("--duration", `${1.5 + Math.random() * 1}s`);
            el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            root.appendChild(el);
            setTimeout(() => el.remove(), 3500);
        }
    }, [plan]);

    const handleSwap = (indexToSwap: number) => {
        if (!plan) return;
        const source = getSourceArrayByDiet(state.dietType);
        const current = plan.menu[indexToSwap];
        const others = source.filter((m) => m.id !== current?.id);
        const pool = others.length > 0 ? others : source;
        const newItem = pool[Math.floor(Math.random() * pool.length)];
        const newMenu = [...plan.menu];
        newMenu[indexToSwap] = newItem;
        setPlan({ ...plan, menu: newMenu });
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center text-[#F54748] font-bold">Loading your bespoke plan...</div>;
    if (!plan) return null;

    const macroMax = { p: Math.max(plan.macros.p, 120), c: Math.max(plan.macros.c, 150), f: Math.max(plan.macros.f, 80) };
    const ringPct = (v: number, max: number) => Math.min(100, (v / max) * 100);

    return (
        <div className="min-h-screen bg-gray-50 pb-32 relative overflow-x-hidden">
            <div id="confetti-root" className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true" />

            {/* Header: Brand + Actions */}
            <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <Link href="/" className="font-serif font-bold text-xl text-[#F54748] hover:opacity-80 transition-opacity">
                        AnyFeast
                    </Link>
                    <div className="flex items-center gap-6">
                        <Link href="/" className="text-sm font-medium text-gray-500 hover:text-gray-900 hidden sm:block">
                            Home
                        </Link>
                        <Link href="/generate-meal-plan/setup" className="text-sm font-medium text-gray-500 hover:text-gray-900">
                            Retake Quiz
                        </Link>
                    </div>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">

                {/* 1. Hero Card: Daily Calorie Target + Projected Goal Date */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-[#F54748] to-[#FF7E5F] text-white p-8 md:p-12 mb-10"
                >
                    <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-medium mb-4 border border-white/30">
                                <Flame className="w-4 h-4 text-yellow-300" />
                                Personal Plan Ready
                            </div>
                            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-2">
                                {plan.dailyCalories} <span className="text-xl opacity-80 font-sans font-medium">kcal/day</span>
                            </h2>
                            <p className="text-white/80 text-lg mb-6">
                                Daily calorie target. Projected goal date: <b>{plan.targetDate}</b>.
                            </p>
                        </div>

                        {/* Placeholder for balance; macro rings go in next section */}
                        <div className="hidden md:block" />
                    </div>
                </motion.div>

                {/* 2. Macro Rings: 3 circular progress indicators */}
                <motion.section
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.4 }}
                    className="grid grid-cols-3 gap-4"
                >
                    {[
                        { key: "p" as const, label: "Protein", color: "text-[#F54748]", stroke: "#F54748", value: plan.macros.p, max: macroMax.p },
                        { key: "c" as const, label: "Carbs", color: "text-amber-600", stroke: "#d97706", value: plan.macros.c, max: macroMax.c },
                        { key: "f" as const, label: "Fats", color: "text-blue-600", stroke: "#2563eb", value: plan.macros.f, max: macroMax.f },
                    ].map(({ key, label, stroke, value, max }) => (
                        <div key={key} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center">
                            <div className="relative w-24 h-24">
                                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 36 36">
                                    <path
                                        fill="none"
                                        stroke="#f3f4f6"
                                        strokeWidth="3"
                                        d="M18 2.5 a 15.5 15.5 0 0 1 0 31 a 15.5 15.5 0 0 1 0 -31"
                                    />
                                    <motion.path
                                        fill="none"
                                        stroke={stroke}
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: ringPct(value, max) / 100 }}
                                        transition={{ duration: 0.8, delay: 0.2 }}
                                        d="M18 2.5 a 15.5 15.5 0 0 1 0 31 a 15.5 15.5 0 0 1 0 -31"
                                    />
                                </svg>
                                <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-gray-900">{value}g</span>
                            </div>
                            <span className="mt-2 text-sm font-medium text-gray-600">{label}</span>
                        </div>
                    ))}
                </motion.section>

                {/* 3. The Menu: 4 meals with Swap */}
                <div>
                    <div className="flex items-center justify-between mb-6 px-2">
                        <h2 className="text-2xl font-serif font-bold text-gray-900">Your Daily Menu</h2>
                        <button onClick={() => window.location.reload()} className="text-sm font-medium text-[#F54748] flex items-center gap-1 hover:underline">
                            <RefreshCcw className="w-4 h-4" /> Reset Plan
                        </button>
                    </div>

                    <div className="space-y-4">
                        {plan.menu.map((meal, idx) => (
                            <motion.div
                                key={`${meal.id}-${idx}`}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.08 }}
                                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4 items-center group relative overflow-hidden"
                            >
                                <div className="w-24 h-24 rounded-xl bg-gray-100 flex-shrink-0 relative overflow-hidden">
                                    <img src={meal.image || "https://source.unsplash.com/random/200x200/?food"} alt={meal.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <div className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-1">
                                                {idx === 0 ? "Breakfast" : idx === 1 ? "Lunch" : idx === 2 ? "Snack" : "Dinner"}
                                            </div>
                                            <h3 className="font-bold text-lg text-gray-900 mb-1 truncate pr-8">{meal.name}</h3>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 mt-1">
                                        <span className="flex items-center gap-1"><Flame className="w-3 h-3 text-orange-500" /> {meal.calories} kcal</span>
                                        <span className="text-gray-300">|</span>
                                        <span>P: {meal.protein}</span>
                                        <span>C: {meal.carbs}</span>
                                        <span>F: {meal.fat}</span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleSwap(idx)}
                                    className="absolute top-4 right-4 p-2 text-gray-300 hover:text-[#F54748] hover:bg-red-50 rounded-full transition-all"
                                    title="Swap this meal"
                                    aria-label="Swap this meal"
                                >
                                    <RefreshCcw className="w-5 h-5" />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* 3. Water & Add-ons */}
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded-2xl p-6 flex items-center gap-4 cursor-pointer hover:bg-blue-100 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-500">
                            <Droplets className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="font-bold text-gray-900 text-lg">Hydration Goal</div>
                            <div className="text-blue-600 font-medium">0 / 8 Glasses</div>
                        </div>
                    </div>
                    <div className="bg-green-50 rounded-2xl p-6 flex items-center gap-4 cursor-pointer hover:bg-green-100 transition-colors">
                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                            <Check className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="font-bold text-gray-900 text-lg">Goal Strength</div>
                            <div className="text-green-700 font-medium">On Track</div>
                        </div>
                    </div>
                </div>

                {/* Back to Home Link (Bottom) */}
                <div className="text-center pt-8 pb-4">
                    <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#F54748] transition-colors font-medium">
                        <ChevronLeft className="w-4 h-4" /> Back to Homepage
                    </Link>
                </div>
            </main>

            {/* Sticky Action Bar: Fake cart */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] z-50">
                <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
                    <div className="hidden md:block">
                        <div className="text-sm text-gray-400">Total Bundle Price</div>
                        <div className="text-xl font-bold text-gray-900">₹1,299 <span className="text-sm font-normal text-gray-500 line-through">₹2,400</span></div>
                    </div>
                    <button type="button" className="flex-1 md:flex-none md:w-auto px-8 py-4 bg-[#F54748] text-white font-bold rounded-xl shadow-lg shadow-red-200 hover:bg-red-600 flex items-center justify-center gap-2 transition-all hover:scale-105">
                        <ShoppingBag className="w-5 h-5" />
                        Get All Ingredients for ₹1,299
                    </button>
                </div>
            </div>

        </div>
    );
}
