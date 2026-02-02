"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function AIHero() {
    return (
        <section className="relative pt-20 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content */}
                    <div className="lg:w-1/2 space-y-8 text-center lg:text-left relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-full text-sm font-bold tracking-wide border border-red-100"
                        >
                            <Sparkles className="w-4 h-4" />
                            <span>Powered by AnyFeast AI 2.0</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.8 }}
                            className="text-5xl sm:text-6xl md:text-7xl font-serif font-bold text-gray-900 leading-[1.1]"
                        >
                            Meet Your New <br className="hidden lg:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                                AI Sous-Chef
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-lg md:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                        >
                            Stop scrolling and start cooking. Our advanced AI analyzes your cravings, dietary goals, and available ingredients to build the perfect meal plan in seconds.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
                        >
                            <Link href="/generate-meal-plan/setup" className="w-full sm:w-auto px-8 py-4 bg-[#F54748] text-white font-bold rounded-full shadow-lg shadow-red-200 hover:shadow-xl hover:scale-105 transition-all text-lg text-center">
                                Generate My Meal Plan
                            </Link>
                            <span className="text-sm text-gray-500 font-medium">
                                No credit card required • Takes ~2 mins
                            </span>
                        </motion.div>
                    </div>

                    {/* Visual Content */}
                    <div className="lg:w-1/2 relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="relative z-10"
                        >
                            {/* Main Image Container */}
                            <div className="relative aspect-[4/5] md:aspect-square rounded-[2rem] overflow-hidden shadow-2xl">
                                <Image
                                    src="/customer/customer1.png"
                                    alt="Happy cooking"
                                    fill
                                    className="object-cover"
                                    priority
                                />

                                {/* Floating UI Card 1: Smart Personalization */}
                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, delay: 0 }}
                                    className="absolute top-8 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl max-w-[200px]"
                                >
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                                            <span className="text-lg">🥗</span>
                                        </div>
                                        <span className="font-bold text-xs text-gray-800">Smart Choice</span>
                                    </div>
                                    <p className="text-[10px] text-gray-500 leading-tight">Your taste profile suggests you'll love this Mediterranean Salad.</p>
                                </motion.div>

                                {/* Floating UI Card 2: Precision */}
                                <motion.div
                                    animate={{ y: [0, -15, 0] }}
                                    transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                                    className="absolute bottom-8 left-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl max-w-[180px]"
                                >
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-xs font-bold text-gray-900">Cooking Time</span>
                                        <span className="text-xs font-bold text-[#F54748]">15m</span>
                                    </div>
                                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                        <div className="w-2/3 h-full bg-[#F54748]" />
                                    </div>
                                </motion.div>

                            </div>
                        </motion.div>

                        {/* Background Decorations */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-red-50 to-orange-50 rounded-full blur-3xl -z-10 opacity-60" />
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-yellow-100 rounded-full blur-2xl -z-10" />
                    </div>

                </div>
            </div>
        </section>
    );
}
