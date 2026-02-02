"use client";

import { useState } from "react";
import { useMealPlan, MealPlanProvider } from "@/context/MealPlanContext";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Clock, Zap, ChefHat, UtensilsCrossed, Leaf } from "lucide-react";

// --- Sub-Components (Ideally these would be in separate files, but keeping here for speed/context) ---

const DemographicsStep = ({ onNext }: { onNext: () => void }) => {
    const { state, updateState } = useMealPlan();

    return (
        <div className="space-y-8">
            <div className="space-y-2 text-center">
                <h2 className="text-3xl font-serif font-bold text-gray-900">Let's get to know you</h2>
                <p className="text-gray-500">To calculate your needs, we need a few basics.</p>
            </div>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">I live in</label>
                    <select
                        value={state.country}
                        onChange={(e) => updateState({ country: e.target.value })}
                        className="w-full p-4 rounded-xl border border-gray-200 bg-white focus:border-[#F54748] focus:ring-1 focus:ring-[#F54748] outline-none transition-all"
                    >
                        <option value="India">🇮🇳 India</option>
                        <option value="UK">🇬🇧 United Kingdom</option>
                        <option value="USA">🇺🇸 USA</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">I identify as</label>
                    <div className="grid grid-cols-3 gap-4">
                        {["Male", "Female", "Other"].map((g) => (
                            <button
                                key={g}
                                onClick={() => updateState({ gender: g as any })}
                                className={`p-4 rounded-xl border-2 font-medium transition-all ${state.gender === g
                                    ? "border-[#F54748] bg-red-50 text-[#F54748]"
                                    : "border-gray-100 bg-white hover:border-gray-200 text-gray-600"
                                    }`}
                            >
                                {g}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">My Age</label>
                    <input
                        type="number"
                        value={state.age}
                        onChange={(e) => updateState({ age: parseInt(e.target.value) || "" })}
                        placeholder="e.g. 28"
                        className="w-full p-4 rounded-xl border border-gray-200 bg-white focus:border-[#F54748] focus:ring-1 focus:ring-[#F54748] outline-none transition-all"
                    />
                </div>
            </div>

            <button
                onClick={onNext}
                disabled={!state.gender || !state.age}
                className="w-full py-4 bg-[#F54748] text-white font-bold rounded-xl shadow-lg hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Next Step
            </button>
        </div>
    );
};

const MeasurementsStep = ({ onNext, onBack }: { onNext: () => void; onBack: () => void }) => {
    const { state, updateState } = useMealPlan();
    const isMetric = state.unit === "Metric";

    return (
        <div className="space-y-8">
            <div className="space-y-2 text-center">
                <h2 className="text-3xl font-serif font-bold text-gray-900">Your Measurements</h2>
                <p className="text-gray-500">This helps us calculate your exact calorie burn.</p>
            </div>

            {/* Unit Toggle */}
            <div className="flex justify-center">
                <div className="bg-gray-100 p-1 rounded-lg inline-flex">
                    {["Metric", "Imperial"].map((u) => (
                        <button
                            key={u}
                            onClick={() => updateState({ unit: u as any })}
                            className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${state.unit === u ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            {u} ({u === "Metric" ? "kg/cm" : "lbs/ft"})
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Height ({isMetric ? "cm" : "ft/in"})</label>
                        <input
                            type="number"
                            value={state.height}
                            onChange={(e) => updateState({ height: parseInt(e.target.value) || "" })}
                            placeholder={isMetric ? "175" : "5.9"}
                            className="w-full p-4 rounded-xl border border-gray-200 bg-white focus:border-[#F54748] focus:ring-1 focus:ring-[#F54748] outline-none transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Current Weight ({isMetric ? "kg" : "lbs"})</label>
                        <input
                            type="number"
                            value={state.currentWeight}
                            onChange={(e) => updateState({ currentWeight: parseInt(e.target.value) || "" })}
                            placeholder={isMetric ? "70" : "154"}
                            className="w-full p-4 rounded-xl border border-gray-200 bg-white focus:border-[#F54748] focus:ring-1 focus:ring-[#F54748] outline-none transition-all"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Target Weight ({isMetric ? "kg" : "lbs"})</label>
                    <input
                        type="number"
                        value={state.targetWeight}
                        onChange={(e) => updateState({ targetWeight: parseInt(e.target.value) || "" })}
                        placeholder={isMetric ? "65" : "143"}
                        className="w-full p-4 rounded-xl border border-gray-200 bg-white focus:border-[#F54748] focus:ring-1 focus:ring-[#F54748] outline-none transition-all"
                    />
                    {state.currentWeight && state.targetWeight && (
                        <div className="mt-2 text-right text-sm font-medium text-[#F54748]">
                            {state.targetWeight < Number(state.currentWeight) ? "↓ Weight Loss" : "↑ Weight Gain"} Goal
                        </div>
                    )}
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Pace</label>
                    <div className="space-y-2">
                        {["Slow", "Moderate", "Aggressive", "Max"].map((p) => (
                            <button
                                key={p}
                                onClick={() => updateState({ pace: p as any })}
                                className={`w-full p-4 rounded-xl border-2 text-left flex justify-between items-center transition-all ${state.pace === p
                                    ? "border-[#F54748] bg-red-50"
                                    : "border-gray-100 hover:border-gray-200"
                                    }`}
                            >
                                <div>
                                    <div className={`font-bold ${state.pace === p ? "text-[#F54748]" : "text-gray-900"}`}>{p}</div>
                                    <div className="text-xs text-gray-500">{
                                        p === "Slow" ? "Sustainable (~0.25kg/wk)" :
                                            p === "Moderate" ? "Recommended (~0.5kg/wk)" :
                                                p === "Aggressive" ? "Intense (~0.75kg/wk)" :
                                                    "Max (~1kg/wk)"
                                    }</div>
                                </div>
                                {state.pace === p && <Check className="w-5 h-5 text-[#F54748]" />}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex gap-4">
                <button
                    onClick={onBack}
                    className="px-6 py-4 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all"
                >
                    Back
                </button>
                <button
                    onClick={onNext}
                    disabled={!state.height || !state.currentWeight || !state.targetWeight}
                    className="flex-1 py-4 bg-[#F54748] text-white font-bold rounded-xl shadow-lg hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next Step
                </button>
            </div>
        </div>
    );
};

// --- Split Step 3: Activity Level ---
const ActivityLevelStep = ({ onNext, onBack }: { onNext: () => void; onBack: () => void }) => {
    const { state, updateState } = useMealPlan();

    return (
        <div className="space-y-8">
            <div className="space-y-2 text-center">
                <h2 className="text-3xl font-serif font-bold text-gray-900">Activity Level</h2>
                <p className="text-gray-500">How active are you on a daily basis?</p>
            </div>

            <div className="space-y-4">
                {[
                    { level: "Sedentary", desc: "Little to no exercise, desk job", multiplier: "1.2x" },
                    { level: "Light", desc: "Light exercise 1-3 days/week", multiplier: "1.375x" },
                    { level: "Moderate", desc: "Moderate exercise 3-5 days/week", multiplier: "1.55x" },
                    { level: "Active", desc: "Heavy exercise 6-7 days/week", multiplier: "1.725x" },
                    { level: "Very Active", desc: "Physical job or training 2x/day", multiplier: "1.9x" }
                ].map((opt) => (
                    <button
                        key={opt.level}
                        onClick={() => updateState({ activityLevel: opt.level as any })}
                        className={`w-full p-4 rounded-xl border-2 text-left flex justify-between items-center transition-all ${state.activityLevel === opt.level
                            ? "border-[#F54748] bg-red-50"
                            : "border-gray-100 hover:border-gray-200"
                            }`}
                    >
                        <div>
                            <div className={`font-bold ${state.activityLevel === opt.level ? "text-[#F54748]" : "text-gray-900"}`}>{opt.level}</div>
                            <div className="text-xs text-gray-500">{opt.desc}</div>
                        </div>
                        <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-500">{opt.multiplier}</span>
                    </button>
                ))}
            </div>

            <div className="flex gap-4">
                <button onClick={onBack} className="px-6 py-4 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all">Back</button>
                <button onClick={onNext} disabled={!state.activityLevel} className="flex-1 py-4 bg-[#F54748] text-white font-bold rounded-xl shadow-lg hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed">Next Step</button>
            </div>
        </div>
    );
};

// --- Split Step 4: Activity Type ---
const ActivityTypeStep = ({ onNext, onBack }: { onNext: () => void; onBack: () => void }) => {
    const { state, updateState } = useMealPlan();

    const toggleActivity = (activity: string) => {
        const current = state.activities || [];
        if (current.includes(activity)) {
            updateState({ activities: current.filter(a => a !== activity) });
        } else {
            updateState({ activities: [...current, activity] });
        }
    };

    return (
        <div className="space-y-8">
            <div className="space-y-2 text-center">
                <h2 className="text-3xl font-serif font-bold text-gray-900">Your Activities</h2>
                <p className="text-gray-500">Select exercises you enjoy (Optional)</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
                {["Gym / Weights", "Running", "Yoga", "Swimming", "Cricket", "Walking", "Cycling", "HIIT", "Pilates", "Dance"].map((act) => (
                    <button
                        key={act}
                        onClick={() => toggleActivity(act)}
                        className={`px-4 py-3 rounded-xl border font-medium text-sm transition-all ${state.activities?.includes(act)
                            ? "border-[#F54748] bg-[#F54748] text-white shadow-md"
                            : "border-gray-200 bg-white text-gray-600 hover:border-red-200"
                            }`}
                    >
                        {act}
                    </button>
                ))}
            </div>

            <div className="flex gap-4">
                <button onClick={onBack} className="px-6 py-4 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all">Back</button>
                <button onClick={onNext} className="flex-1 py-4 bg-[#F54748] text-white font-bold rounded-xl shadow-lg hover:bg-red-600 transition-all">Next Step</button>
            </div>
        </div>
    );
};

// --- Step 6: Analysis Loading State ---
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const AnalysisStep = () => {
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            router.push("/generate-meal-plan/result");
        }, 3000);
        return () => clearTimeout(timer);
    }, [router]);

    return (
        <div className="py-20 text-center space-y-6">
            <div className="relative w-24 h-24 mx-auto">
                <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-[#F54748] rounded-full border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl">🥗</span>
                </div>
            </div>
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Curating your plan...</h2>
                <p className="text-gray-500 animate-pulse">Analyzing metabolism & dietary preferences</p>
            </div>
        </div>
    );
};

const DietStep = ({ onNext, onBack }: { onNext: () => void; onBack: () => void }) => {
    const { state, updateState } = useMealPlan();

    const toggleAllergy = (allergy: string) => {
        const current = state.allergies || [];
        if (current.includes(allergy)) {
            updateState({ allergies: current.filter(a => a !== allergy) });
        } else {
            updateState({ allergies: [...current, allergy] });
        }
    };

    return (
        <div className="space-y-8">
            <div className="space-y-2 text-center">
                <h2 className="text-3xl font-serif font-bold text-gray-900">Diet & Preferences</h2>
                <p className="text-gray-500">Do you follow any specific diet or have restrictions?</p>
            </div>

            <div className="space-y-6">
                {/* Diet Type */}
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">I prefer eating</label>
                    <div className="grid grid-cols-3 gap-3">
                        {["Anything", "Vegetarian", "Non-Veg", "Vegan", "Keto", "Paleo", "Pescatarian", "Halal", "Jain", "Gluten-Free"].map((diet) => (
                            <button
                                key={diet}
                                onClick={() => updateState({ dietType: diet })}
                                className={`px-3 py-3 rounded-xl border font-medium text-sm transition-all ${state.dietType === diet
                                    ? "border-[#F54748] bg-red-50 text-[#F54748] shadow-sm"
                                    : "border-gray-200 bg-white text-gray-600 hover:border-red-200"
                                    }`}
                            >
                                {diet}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Allergies */}
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Allergies (Select if any)</label>
                    <div className="flex flex-wrap gap-2">
                        {["Peanuts", "Tree Nuts", "Dairy", "Eggs", "Soy", "Shellfish", "Wheat", "Fish"].map((allergy) => (
                            <button
                                key={allergy}
                                onClick={() => toggleAllergy(allergy)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${state.allergies?.includes(allergy)
                                    ? "bg-red-500 text-white border-red-500"
                                    : "bg-gray-50 text-gray-600 border-transparent hover:bg-gray-100"
                                    }`}
                            >
                                {allergy}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Dislikes */}
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Dislikes (Optional)</label>
                    <input
                        type="text"
                        value={state.dislikes}
                        onChange={(e) => updateState({ dislikes: e.target.value })}
                        placeholder="e.g. Mushrooms, Olives, Brinjal"
                        className="w-full p-4 rounded-xl border border-gray-200 bg-white focus:border-[#F54748] focus:ring-1 focus:ring-[#F54748] outline-none transition-all"
                    />
                </div>
            </div>

            <div className="flex gap-4">
                <button
                    onClick={onBack}
                    className="px-6 py-4 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all"
                >
                    Back
                </button>
                <button
                    onClick={onNext}
                    disabled={!state.dietType}
                    className="flex-1 py-4 bg-[#F54748] text-white font-bold rounded-xl shadow-lg hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next Step
                </button>
            </div>
        </div>
    );
};

// --- Step: Preferred Cuisines + Additional Health Goals (after Diet) ---
const CUISINES = [
    { id: "Indian", flag: "🇮🇳" },
    { id: "Chinese", flag: "🇨🇳" },
    { id: "Korean", flag: "🇰🇷" },
    { id: "Italian", flag: "🇮🇹" },
    { id: "Japanese", flag: "🇯🇵" },
    { id: "Mexican", flag: "🇲🇽" },
    { id: "Thai", flag: "🇹🇭" },
    { id: "Mediterranean", flag: "🏛️" },
    { id: "American", flag: "🇺🇸" },
    { id: "French", flag: "🇫🇷" },
];

const HEALTH_GOALS = [
    { id: "Muscle Gain", emoji: "💪" },
    { id: "Heart Health", emoji: "❤️" },
    { id: "Brain Health", emoji: "🧠" },
    { id: "Hair Fall Control", emoji: "💇‍♀️" },
    { id: "Sugar Control", emoji: "🩸" },
    { id: "Bone Health", emoji: "🦴" },
    { id: "Eye Health", emoji: "👁️" },
    { id: "Immunity Boost", emoji: "🛡️" },
    { id: "Better Sleep", emoji: "😴" },
    { id: "Skin Health", emoji: "✨" },
    { id: "Energy Boost", emoji: "⚡" },
    { id: "Stress Relief", emoji: "🧘" },
];

const CuisinesAndHealthStep = ({ onNext, onBack }: { onNext: () => void; onBack: () => void }) => {
    const { state, updateState } = useMealPlan();

    const toggleCuisine = (id: string) => {
        const current = state.preferredCuisines || [];
        if (current.includes(id)) {
            updateState({ preferredCuisines: current.filter((c) => c !== id) });
        } else {
            updateState({ preferredCuisines: [...current, id] });
        }
    };

    const toggleHealthGoal = (id: string) => {
        const current = state.healthGoals || [];
        if (current.includes(id)) {
            updateState({ healthGoals: current.filter((g) => g !== id) });
        } else {
            updateState({ healthGoals: [...current, id] });
        }
    };

    return (
        <div className="space-y-8">
            <div className="space-y-2 text-center">
                <h2 className="text-3xl font-serif font-bold text-gray-900">Preferred Cuisines</h2>
                <p className="text-gray-500">Select at least 1 cuisine you enjoy</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CUISINES.map(({ id, flag }) => (
                    <button
                        key={id}
                        type="button"
                        onClick={() => toggleCuisine(id)}
                        className={`px-4 py-3 rounded-xl border-2 font-medium text-sm transition-all ${state.preferredCuisines?.includes(id)
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                            }`}
                    >
                        {id} ({flag})
                    </button>
                ))}
            </div>

            <div className="space-y-2 text-center pt-4 border-t border-gray-100">
                <h2 className="text-2xl font-serif font-bold text-gray-900">Additional Health Goals (Optional)</h2>
                <p className="text-gray-500 text-sm">Select any specific health concerns you&apos;d like to address</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {HEALTH_GOALS.map(({ id, emoji }) => (
                    <button
                        key={id}
                        type="button"
                        onClick={() => toggleHealthGoal(id)}
                        className={`px-3 py-2.5 rounded-xl border-2 font-medium text-sm transition-all ${state.healthGoals?.includes(id)
                            ? "border-[#F54748] bg-red-50 text-[#F54748]"
                            : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                            }`}
                    >
                        {id} ({emoji})
                    </button>
                ))}
            </div>
            {state.healthGoals && state.healthGoals.length > 0 && (
                <p className="text-center text-sm text-gray-500">{state.healthGoals.length} goal(s) selected</p>
            )}

            <div className="flex gap-4">
                <button type="button" onClick={onBack} className="px-6 py-4 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all">Back</button>
                <button
                    type="button"
                    onClick={onNext}
                    disabled={!state.preferredCuisines?.length}
                    className="flex-1 py-4 bg-[#F54748] text-white font-bold rounded-xl shadow-lg hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next Step
                </button>
            </div>
        </div>
    );
};

// --- Step: Max Cooking Time + Chef Type ---
const CookingTimeAndChefStep = ({ onNext, onBack }: { onNext: () => void; onBack: () => void }) => {
    const { state, updateState } = useMealPlan();

    const cookingTimeOptions = [
        { id: "15-30 mins", subtitle: "Quick & Easy", icon: Zap },
        { id: "45-60 mins", subtitle: "Moderate Time", icon: Clock },
        { id: "I love to cook", subtitle: "No Time Limit", icon: ChefHat },
    ];

    const chefOptions = [
        { id: "Air Fryer", subtitle: "Modern & Fast", icon: UtensilsCrossed },
        { id: "Rice Cooker", subtitle: "Simple Setup", icon: UtensilsCrossed },
        { id: "Full Kitchen", subtitle: "All Equipment", icon: ChefHat },
    ];

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h2 className="text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                    <Clock className="w-6 h-6 text-[#F54748]" />
                    Max Cooking Time Per Meal
                </h2>
                <p className="text-gray-500">How much time can you dedicate to cooking?</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {cookingTimeOptions.map(({ id, subtitle, icon: Icon }) => (
                    <button
                        key={id}
                        type="button"
                        onClick={() => updateState({ maxCookingTime: id })}
                        className={`p-4 rounded-xl border-2 text-left transition-all ${state.maxCookingTime === id
                            ? "border-[#F54748] bg-red-50"
                            : "border-gray-100 hover:border-gray-200"
                            }`}
                    >
                        <Icon className={`w-6 h-6 mb-2 ${state.maxCookingTime === id ? "text-[#F54748]" : "text-gray-400"}`} />
                        <div className={`font-bold ${state.maxCookingTime === id ? "text-[#F54748]" : "text-gray-900"}`}>{id}</div>
                        <div className="text-xs text-gray-500">{subtitle}</div>
                    </button>
                ))}
            </div>

            <div className="space-y-2 pt-4 border-t border-gray-100">
                <h2 className="text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                    <ChefHat className="w-6 h-6 text-[#F54748]" />
                    What Type of Chef Are You?
                </h2>
                <p className="text-gray-500">Select your kitchen setup</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {chefOptions.map(({ id, subtitle, icon: Icon }) => (
                    <button
                        key={id}
                        type="button"
                        onClick={() => updateState({ chefType: id })}
                        className={`p-4 rounded-xl border-2 text-left flex items-center gap-3 transition-all ${state.chefType === id
                            ? "border-[#F54748] bg-[#F54748] text-white"
                            : "border-gray-100 hover:border-gray-200"
                            }`}
                    >
                        <Icon className={`w-6 h-6 shrink-0 ${state.chefType === id ? "text-white" : "text-gray-400"}`} />
                        <div>
                            <div className={`font-bold ${state.chefType === id ? "text-white" : "text-gray-900"}`}>{id}</div>
                            <div className={`text-xs ${state.chefType === id ? "text-white/80" : "text-gray-500"}`}>{subtitle}</div>
                        </div>
                    </button>
                ))}
            </div>

            <div className="flex gap-4">
                <button type="button" onClick={onBack} className="px-6 py-4 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all">Back</button>
                <button
                    type="button"
                    onClick={onNext}
                    disabled={!state.maxCookingTime || !state.chefType}
                    className="flex-1 py-4 bg-[#F54748] text-white font-bold rounded-xl shadow-lg hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next Step
                </button>
            </div>
        </div>
    );
};

// --- Step: Main Heavy Meal + Cooking Frequency ---
const MealTimeAndFrequencyStep = ({ onNext, onBack }: { onNext: () => void; onBack: () => void }) => {
    const { state, updateState } = useMealPlan();

    const heavyMealOptions = [
        { id: "Breakfast", subtitle: "Heavy morning meal", icon: "🍽️" },
        { id: "Lunch", subtitle: "Main midday meal", icon: "☀️" },
        { id: "Dinner", subtitle: "Substantial evening meal", icon: "🌙" },
    ];

    const frequencyOptions = [
        { id: "Daily (3 meals/day)", subtitle: "Breakfast, Lunch & Dinner" },
        { id: "Daily (1 meal/day)", subtitle: "One main meal daily" },
        { id: "5 times a week", subtitle: "Weekdays only" },
        { id: "3 times a week", subtitle: "Alternate days" },
        { id: "2 times a week", subtitle: "Weekend cooking" },
        { id: "Once a week", subtitle: "Batch cooking" },
    ];

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h2 className="text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                    <UtensilsCrossed className="w-6 h-6 text-[#F54748]" />
                    When Do You Prefer Your Main Heavy Meal?
                </h2>
                <p className="text-gray-500">We&apos;ll place your most substantial, calorie-dense recipes at this time</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {heavyMealOptions.map(({ id, subtitle, icon }) => (
                    <button
                        key={id}
                        type="button"
                        onClick={() => updateState({ mainHeavyMealTime: id })}
                        className={`p-4 rounded-xl border-2 text-left transition-all ${state.mainHeavyMealTime === id
                            ? "border-amber-500 bg-amber-50"
                            : "border-gray-100 hover:border-gray-200"
                            }`}
                    >
                        <span className="text-2xl mb-2 block">{icon}</span>
                        <div className={`font-bold ${state.mainHeavyMealTime === id ? "text-amber-700" : "text-gray-900"}`}>{id}</div>
                        <div className="text-xs text-gray-500">{subtitle}</div>
                    </button>
                ))}
            </div>

            <div className="space-y-2 pt-4 border-t border-gray-100">
                <h2 className="text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                    <ChefHat className="w-6 h-6 text-[#F54748]" />
                    How Often Do You Want To Cook?
                </h2>
                <p className="text-gray-500">We&apos;ll plan your meals based on your cooking frequency</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {frequencyOptions.map(({ id, subtitle }) => (
                    <button
                        key={id}
                        type="button"
                        onClick={() => updateState({ cookingFrequency: id })}
                        className={`p-4 rounded-xl border-2 text-left transition-all ${state.cookingFrequency === id
                            ? "border-green-500 bg-green-50"
                            : "border-gray-100 hover:border-gray-200"
                            }`}
                    >
                        <div className={`font-bold ${state.cookingFrequency === id ? "text-green-700" : "text-gray-900"}`}>{id}</div>
                        <div className="text-xs text-gray-500">{subtitle}</div>
                    </button>
                ))}
            </div>

            <div className="flex gap-4">
                <button type="button" onClick={onBack} className="px-6 py-4 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all">Back</button>
                <button
                    type="button"
                    onClick={onNext}
                    disabled={!state.mainHeavyMealTime || !state.cookingFrequency}
                    className="flex-1 py-4 bg-[#F54748] text-white font-bold rounded-xl shadow-lg hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next Step
                </button>
            </div>
        </div>
    );
};

// --- Step: Food Preference - Cooking Days + Weekly Budget ---
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const COOKING_DAYS_REQUIRED = 3;

const FoodPreferenceStep = ({ onNext, onBack }: { onNext: () => void; onBack: () => void }) => {
    const { state, updateState } = useMealPlan();
    const dietLabel = state.dietType || "Vegetarian";
    const isDefaultNonVeg = (state.dietType || "").toLowerCase().includes("non");

    const getDayEntry = (day: string) => state.cookingDays?.find((d) => d.day === day);

    const toggleDay = (day: string) => {
        const current = state.cookingDays || [];
        const existing = current.find((d) => d.day === day);
        if (existing) {
            const next = current.filter((d) => d.day !== day);
            updateState({ cookingDays: next });
            return;
        }
        if (current.length >= COOKING_DAYS_REQUIRED) return;
        const type: "veg" | "non-veg" = isDefaultNonVeg ? "non-veg" : "veg";
        updateState({ cookingDays: [...current, { day, type }] });
    };

    const cycleDayType = (day: string) => {
        const current = state.cookingDays || [];
        const entry = current.find((d) => d.day === day);
        if (!entry) return;
        const next = current.map((d) =>
            d.day === day ? { ...d, type: (d.type === "veg" ? "non-veg" : "veg") as "veg" | "non-veg" } : d
        );
        updateState({ cookingDays: next });
    };

    const handleDayClick = (day: string) => {
        const entry = getDayEntry(day);
        if (entry) cycleDayType(day);
        else toggleDay(day);
    };

    const selectedCount = state.cookingDays?.length ?? 0;
    const mealsFromFrequency = 3;
    const perMealAverage = state.weeklyBudget && mealsFromFrequency ? Math.round(state.weeklyBudget / mealsFromFrequency) : 0;

    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h2 className="text-2xl font-serif font-bold text-gray-900 flex items-center gap-2">
                    <Leaf className="w-6 h-6 text-[#F54748]" />
                    Food Preference
                </h2>
            </div>

            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 text-sm text-blue-900">
                Based on your &quot;{dietLabel}&quot; diet selection, we&apos;ve pre-selected the days below. Select {COOKING_DAYS_REQUIRED} days for cooking. Tap selected days again to toggle between vegetarian 🌱 and non-vegetarian 🍗.
            </div>

            <p className="text-sm text-gray-600">
                Step 1: Select {COOKING_DAYS_REQUIRED} days for cooking.
                <br />
                Step 2: Tap selected days again to toggle between vegetarian 🌱 and non-vegetarian 🍗.
            </p>

            <div>
                <p className="text-sm font-bold text-gray-700 mb-2">Your Cooking Days ({selectedCount}/{COOKING_DAYS_REQUIRED} selected):</p>
                <div className="flex gap-2 flex-wrap">
                    {DAYS.map((day) => {
                        const entry = getDayEntry(day);
                        const isSelected = !!entry;
                        return (
                            <button
                                key={day}
                                type="button"
                                onClick={() => handleDayClick(day)}
                                className={`min-w-[4rem] py-3 px-4 rounded-xl border-2 font-medium text-sm transition-all flex flex-col items-center gap-1 relative ${isSelected
                                    ? "border-[#F54748] bg-orange-50"
                                    : "border-gray-200 bg-white hover:border-gray-300"
                                    }`}
                            >
                                {isSelected && <Check className="absolute top-1 right-1 w-4 h-4 text-blue-600 shrink-0" />}
                                <span>{day}</span>
                                {entry && (
                                    <span className="text-lg" title={entry.type === "veg" ? "Vegetarian" : "Non-vegetarian"}>
                                        {entry.type === "veg" ? "🌱" : "🍗"}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            <p className="text-sm text-gray-500">
                💡 First click: Select a day for cooking (adds ✔ checkmark)
                <br />
                💡 Second click: Toggle between vegetarian 🌱 (green) and non-vegetarian 🍗 (orange)
            </p>

            {state.cookingDays && state.cookingDays.length > 0 && (
                <p className="text-sm text-gray-600">
                    📅 Cooking Days: {state.cookingDays.map((d) => `${d.day} ${d.type === "veg" ? "🌱" : "🍗"}`).join(", ")}
                </p>
            )}

            {selectedCount > 0 && selectedCount < COOKING_DAYS_REQUIRED && (
                <p className="text-sm font-medium text-red-600 flex items-center gap-1">
                    ⚠️ Please select {COOKING_DAYS_REQUIRED - selectedCount} more day(s)
                </p>
            )}

            <div className="pt-4 border-t border-gray-100 space-y-3">
                <p className="text-sm font-bold text-gray-700">₹ Weekly Budget</p>
                <p className="text-xs text-gray-500">Total budget for all meals ({mealsFromFrequency} meals based on your cooking frequency)</p>
                <p className="text-lg font-bold text-gray-900">Weekly Budget: ₹{state.weeklyBudget?.toLocaleString("en-IN") ?? "1500"}</p>
                <input
                    type="range"
                    min={500}
                    max={5000}
                    step={100}
                    value={state.weeklyBudget ?? 1500}
                    onChange={(e) => updateState({ weeklyBudget: Number(e.target.value) })}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#F54748]"
                />
                <p className="text-sm text-gray-500">= ₹{perMealAverage} per meal average</p>
            </div>

            <div className="flex gap-4">
                <button type="button" onClick={onBack} className="px-6 py-4 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all">Back</button>
                <button
                    type="button"
                    onClick={onNext}
                    disabled={selectedCount !== COOKING_DAYS_REQUIRED}
                    className="flex-1 py-4 bg-[#F54748] text-white font-bold rounded-xl shadow-lg hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Create My Plan
                </button>
            </div>
        </div>
    );
};

// --- Main Wizard Layout ---

const STEPS = [
    { component: DemographicsStep, progress: 10 },
    { component: MeasurementsStep, progress: 20 },
    { component: ActivityLevelStep, progress: 30 },
    { component: ActivityTypeStep, progress: 40 },
    { component: DietStep, progress: 50 },
    { component: CuisinesAndHealthStep, progress: 60 },
    { component: CookingTimeAndChefStep, progress: 70 },
    { component: MealTimeAndFrequencyStep, progress: 80 },
    { component: FoodPreferenceStep, progress: 90 },
    { component: AnalysisStep, progress: 100 },
];

function WizardContainer() {
    const [stepIndex, setStepIndex] = useState(0);
    const CurrentStep = STEPS[stepIndex].component;
    const progress = STEPS[stepIndex].progress;

    const nextStep = () => {
        if (stepIndex < STEPS.length - 1) setStepIndex(stepIndex + 1);
    };

    const prevStep = () => {
        if (stepIndex > 0) setStepIndex(stepIndex - 1);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="w-full max-w-lg">
                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex justify-between text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">
                        <span>Step {stepIndex + 1} of {STEPS.length}</span>
                        <span>{STEPS[stepIndex].progress}% Completed</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-[#F54748] transition-all duration-500 ease-out"
                            style={{ width: `${STEPS[stepIndex].progress}%` }}
                        />
                    </div>
                </div>

                {/* Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-[2rem] shadow-xl border border-gray-100 p-6 md:p-10"
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={stepIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                        >
                            <CurrentStep onNext={nextStep} onBack={prevStep} />
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}

export default function WizardPage() {
    return (
        <WizardContainer />
    );
}
