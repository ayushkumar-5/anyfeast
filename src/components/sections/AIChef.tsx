"use client";

import { motion } from "framer-motion";
import { Sparkles, Bot, ChefHat, Utensils } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const features = [
    {
        icon: Bot,
        title: "Smart Personalization",
        description: "Our AI learns your taste preferences over time to suggest recipes you'll actually love.",
    },
    {
        icon: Sparkles,
        title: "Zero-Waste Cooking",
        description: "Generate recipes based on ingredients you already have in your pantry.",
    },
    {
        icon: ChefHat,
        title: "Chef-Level Precision",
        description: "Get precise cooking times and step-by-step guidance tailored to your skill level.",
    },
];

export default function AIChef() {
    return (
        <section className="relative py-20 overflow-hidden bg-black text-white">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black z-0" />

            {/* Decorative Glows */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-primary/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-yellow-primary/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Content */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700 backdrop-blur-sm mb-6">
                                <Sparkles className="w-4 h-4 text-yellow-primary" />
                                <span className="text-sm font-medium text-gray-300">Powered by AnyFeast AI 2.0</span>
                            </div>

                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif leading-tight">
                                Meet Your New <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-primary to-orange-500">
                                    AI Sous-Chef
                                </span>
                            </h2>

                            <p className="text-gray-400 text-lg leading-relaxed max-w-xl mt-6">
                                Stop scrolling and start cooking. Our advanced AI analyzes your cravings,
                                dietary goals, and available ingredients to build the perfect meal plan
                                in seconds.
                            </p>
                        </motion.div>

                        {/* Feature List */}
                        <div className="space-y-6">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="flex items-start gap-4 p-4 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-red-primary/30 transition-colors group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center shrink-0 group-hover:bg-red-primary group-hover:text-white transition-colors text-red-primary">
                                        <feature.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg mb-1 group-hover:text-red-primary transition-colors">{feature.title}</h3>
                                        <p className="text-gray-400 text-sm leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            viewport={{ once: true }}
                            className="pt-4"
                        >
                            <Link href="/generate-meal-plan" className="px-8 py-4 bg-red-primary rounded-full font-bold text-white hover:bg-red-600 transition-all hover:scale-105 shadow-[0_0_30px_-5px_rgba(245,71,72,0.4)] flex items-center gap-2 w-fit">
                                <Bot className="w-5 h-5" />
                                Generate My Meal Plan
                            </Link>
                        </motion.div>
                    </div>

                    {/* Right: Visual */}
                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="relative aspect-square md:aspect-[4/5] rounded-[3rem] overflow-hidden border border-gray-800 bg-gray-900/50 backdrop-blur-xl"
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80 z-10" />

                            {/* Abstract AI/Food UI Overlay */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 p-8 text-center space-y-6">

                                {/* Floating Recipe Cards Effect */}
                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="w-full max-w-sm bg-gray-900/90 border border-gray-700 p-4 rounded-2xl backdrop-blur-md shadow-2xl text-left"
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                                            <Utensils className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-gray-400">Recommendation</div>
                                            <div className="font-bold text-sm">Spicy Basil Chicken</div>
                                        </div>
                                        <div className="ml-auto text-xs font-mono text-green-400">98% Match</div>
                                    </div>
                                    <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden mb-2">
                                        <div className="h-full bg-green-500 w-[98%]" />
                                    </div>
                                    <div className="flex gap-2 text-[10px] text-gray-400">
                                        <span className="px-2 py-1 bg-gray-800 rounded-md border border-gray-700">High Protein</span>
                                        <span className="px-2 py-1 bg-gray-800 rounded-md border border-gray-700">Under 30 mins</span>
                                    </div>
                                </motion.div>

                                <motion.div
                                    animate={{ y: [0, 15, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                    className="absolute bottom-20 right-8 w-48 bg-gray-800/90 border border-gray-600 p-4 rounded-2xl backdrop-blur-md shadow-2xl text-left"
                                >
                                    <div className="text-xs text-gray-400 mb-2">Generating shopping list...</div>
                                    <div className="space-y-2">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="flex gap-2 items-center">
                                                <div className="w-3 h-3 rounded-full border border-gray-500" />
                                                <div className="h-2 bg-gray-600 rounded w-full animate-pulse" style={{ width: ['60%', '80%', '50%'][i - 1] }} />
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                            </div>

                            {/* Background Image of Food (Darkened) */}
                            <Image
                                src="https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=2070&auto=format&fit=crop"
                                alt="AI Cooking"
                                fill
                                className="object-cover opacity-60 hover:scale-105 transition-transform duration-[2s]"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
