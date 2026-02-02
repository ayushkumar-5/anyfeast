"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import TrustBanner from "@/components/sections/TrustBanner";
import AIHero from "@/components/sections/AIHero";
import RecipeCard from "@/components/RecipeCard";
import { recipes } from "@/data/recipes";
import { motion } from "framer-motion";
import { Check, Star, Play, ChevronRight, ChevronDown, Sparkles, ShieldCheck } from "lucide-react";

const steps = [
    {
        title: "Preference Setup",
        desc: "Tell us about your body, lifestyle, and food preferences.",
        icon: "⚙️",
    },
    {
        title: "Goal Definition",
        desc: "Weight loss? Muscle gain? Maintenance? We calibrate for you.",
        icon: "🎯",
    },
    {
        title: "AI Analysis",
        desc: "Our engine calculates calories, macros, and plans your week.",
        icon: "🧠",
    },
    {
        title: "Instant Plan",
        desc: "Get your personalized plan and order ingredients instantly.",
        icon: "✅",
    },
];

const features = [
    { title: "Effortless weekly meal planning", desc: "Save hours every week." },
    { title: "Smart shopping lists", desc: "Auto-generated from your plan." },
    { title: "Step-by-step cooking mode", desc: "Never miss a step." },
    { title: "Nutrition & macro tracking", desc: "Hit your goals automatically." },
    { title: "Global cuisines, local ingredients", desc: "World flavors, accessible." },
];

const cuisines = [
    { name: "Indian", img: "https://images.unsplash.com/photo-1585937421612-70a008356f36?q=80&w=200&auto=format&fit=crop" },
    { name: "Italian", img: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?q=80&w=200&auto=format&fit=crop" },
    { name: "Japanese", img: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?q=80&w=200&auto=format&fit=crop" },
    { name: "Mediterranean", img: "https://images.unsplash.com/photo-1529312266912-b33cf6227e24?q=80&w=200&auto=format&fit=crop" },
];

const faqs = [
    { q: "Is the AI accurate?", a: "Yes, our AI is trained on thousands of verified recipes and nutritional databases to ensure precision." },
    { q: "Can I handle allergies?", a: "Absolutely. You can exclude any allergens (nuts, dairy, gluten, etc.) during setup." },
    { q: "How much does it cost?", a: "The first week is completely free. After that, we have flexible plans starting from ₹199/month." },
    { q: "Is my data safe?", a: "We value your privacy. Your health data is encrypted and never shared with third parties." },
];

export default function GenerateMealPlanPage() {
    return (
        <main className="min-h-screen bg-white">
            <TrustBanner />
            <Navbar />

            {/* 2. Hero Section - Component */}
            <AIHero />

            {/* 3. Menu Discovery (Food = Proof) */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-[#F54748] font-bold tracking-wider text-sm uppercase">Global Flavors</span>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mt-2 mb-4">
                            World Class Cuisines
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Before we talk AI, let's talk taste. We bring authentic recipes from around the globe to your kitchen.
                        </p>
                    </div>

                    {/* Cuisine Carousel (Visual) */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
                        {cuisines.map((c) => (
                            <div key={c.name} className="relative aspect-square rounded-full overflow-hidden border-4 border-white shadow-lg mx-auto w-full max-w-[200px]">
                                <Image src={c.img} alt={c.name} fill className="object-cover hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                    <span className="text-white font-bold text-lg">{c.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. AI Invitation Section (Bridge) */}
            <section className="py-24 relative overflow-hidden bg-[#1a1a1a] text-white">
                {/* Background Glows */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-[#F54748] opacity-10 blur-3xl rounded-full translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-1/2 h-full bg-blue-500 opacity-10 blur-3xl rounded-full -translate-x-1/2" />

                <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 leading-tight">
                        Get personalised meal ideas <br />
                        made <span className="text-[#F54748]">just for you</span> 🧑‍🍳
                    </h2>
                    <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-light">
                        Tell us about your body, lifestyle, and food preferences — our AI will calculate calories, macros, and meals tailored exactly to you.
                    </p>
                    <Link href="/generate-meal-plan/setup" className="px-10 py-5 bg-[#F54748] text-white font-bold rounded-full shadow-lg shadow-red-900/50 hover:shadow-xl hover:scale-105 transition-all text-xl">
                        Generate My Meal Plan
                    </Link>
                </div>
            </section>

            {/* 5. How It Works (Simplified) */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center mb-16">How it works</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {steps.map((step, i) => (
                            <div key={i} className="text-center group">
                                <div className="w-20 h-20 bg-red-50 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6 group-hover:scale-110 transition-transform ring-1 ring-red-100">
                                    {step.icon}
                                </div>
                                <h3 className="font-bold text-xl mb-3 text-gray-900">{step.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 6. Features & Value */}
            <section className="py-24 bg-red-50/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2">
                        <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                            <Image src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=800&auto=format&fit=crop" alt="Cooking interface" fill className="object-cover" />
                        </div>
                    </div>
                    <div className="lg:w-1/2 space-y-8">
                        <h2 className="text-4xl font-serif font-bold text-gray-900">
                            Everything you need for <br /> perfect meals
                        </h2>
                        <div className="space-y-4">
                            {features.map((f, i) => (
                                <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                                    <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 mt-0.5">
                                        <Check className="w-3.5 h-3.5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">{f.title}</h4>
                                        <p className="text-sm text-gray-500">{f.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. Pricing Section */}
            <section className="py-24 bg-white">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <span className="text-[#F54748] font-bold uppercase tracking-wider text-sm mb-4 block">Simple Pricing</span>
                    <h2 className="text-4xl font-serif font-bold mb-6">Start with a Free Week</h2>
                    <p className="text-gray-500 mb-12">Experience the magic of AI meal planning without any commitment.</p>

                    <div className="bg-white p-8 rounded-3xl border-2 border-red-100 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-[#F54748] text-white text-xs font-bold px-4 py-1 rounded-bl-xl">MOST POPULAR</div>
                        <div className="text-5xl font-bold text-gray-900 mb-2">₹199<span className="text-lg text-gray-400 font-normal">/mo</span></div>
                        <p className="text-gray-500 mb-8">after 7-day free trial</p>
                        <button className="w-full py-4 bg-[#F54748] text-white font-bold rounded-xl hover:bg-red-600 transition-colors shadow-md text-lg mb-4">
                            Start Free Week
                        </button>
                        <div className="flex items-center justify-center gap-4 text-xs text-gray-400">
                            <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Secure payment</span>
                            <span>•</span>
                            <span>Cancel anytime</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. Recipes Showcase */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold mb-12 text-center">Preview Your Culinary Journey</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {recipes.slice(0, 3).map((r, i) => (
                            <div key={i} className="pointer-events-none">
                                <RecipeCard recipe={r} />
                            </div>
                        ))}
                    </div>
                    <div className="mt-12 text-center">
                        <Link href="/recipes" className="inline-flex items-center gap-2 text-[#F54748] font-bold hover:underline">
                            View More Recipes <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* 9. Testimonials (Reusing existing component style but specific content) */}
            <section className="py-24 bg-white">
                {/* ... reusing existing testimonials section component in real layout, simplified here ... */}
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-serif font-bold mb-16">Loved by 10,000+ Home Chefs</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Priya S.", role: "Busy Mom", text: "Finally, a plan that understands my kids won't eat spicy food. Life saver." },
                            { name: "Rahul M.", role: "Fitness Freak", text: "The macro tracking is spot on. I hit my protein goals easily now." },
                            { name: "Anjali K.", role: "Foodie", text: "I was skeptical about AI recipes, but the Butter Chicken was legit restaurant quality." }
                        ].map((t, i) => (
                            <div key={i} className="bg-gray-50 p-8 rounded-3xl text-left">
                                <div className="flex text-yellow-400 mb-4 items-center gap-1"><Star className="fill-current w-4 h-4" /> <span className="text-sm font-bold text-gray-900">5.0</span></div>
                                <p className="text-gray-700 mb-6 italic">"{t.text}"</p>
                                <div>
                                    <p className="font-bold text-gray-900">{t.name}</p>
                                    <p className="text-xs text-gray-500">{t.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 10. FAQ */}
            <section className="py-24 bg-white border-t border-gray-100">
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {faqs.map((f, i) => (
                            <details key={i} className="group bg-gray-50 rounded-2xl">
                                <summary className="flex cursor-pointer items-center justify-between p-6 font-medium text-gray-900 list-none">
                                    {f.q}
                                    <ChevronDown className="transition-transform group-open:rotate-180" />
                                </summary>
                                <div className="px-6 pb-6 text-gray-500 leading-relaxed">
                                    {f.a}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* 11. Final CTA */}
            <section className="py-32 bg-[#F54748] text-white text-center px-4">
                <div className="max-w-4xl mx-auto space-y-8">
                    <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
                        Transform your meal <br /> planning today
                    </h2>
                    <p className="text-xl text-white/90 max-w-2xl mx-auto">
                        Save time, reduce food waste, and eat better — without stress.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="px-10 py-4 bg-white text-[#F54748] font-bold rounded-full shadow-xl hover:scale-105 transition-transform text-lg">
                            Generate My Meal Plan
                        </button>
                        <button className="px-10 py-4 bg-transparent border-2 border-white/30 hover:bg-white/10 text-white font-bold rounded-full transition-colors text-lg">
                            Learn More
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
