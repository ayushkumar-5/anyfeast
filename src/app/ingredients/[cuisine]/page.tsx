
"use client";

import { useParams, notFound } from "next/navigation";
import { ingredientsData } from "@/lib/ingredients-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, ChevronLeft, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CuisineIngredientsPage() {
    const params = useParams();
    const cuisineSlug = (params?.cuisine as string)?.toLowerCase();
    const cuisineData = ingredientsData[cuisineSlug];

    if (!cuisineData) {
        return (
            <main className="min-h-screen bg-gray-50 flex flex-col">
                <Navbar />
                <div className="flex-grow flex flex-col items-center justify-center p-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Cuisine Not Found</h1>
                    <p className="text-gray-600 mb-8">We couldn't find ingredients for the requested cuisine.</p>
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-red-primary hover:text-red-700 font-bold transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                        Back to Home
                    </Link>
                </div>
                <Footer />
            </main>
        );
    }

    const { name, description, ingredients } = cuisineData;

    return (
        <main className="min-h-screen bg-gray-50">
            <Navbar />

            {/* Hero Section */}
            <div className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                    <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
                        <div>
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors mb-6 text-sm font-medium"
                            >
                                <ChevronLeft className="w-4 h-4" />
                                Back to Home
                            </Link>
                            <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-4">
                                {name} <span className="text-red-primary">Pantry</span>
                            </h1>
                            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
                                {description} Shop the essential ingredients you need to cook authentic {name} meals at home.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Ingredients Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {ingredients.map((item, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            key={item.id}
                            className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group border border-gray-100"
                        >
                            {/* Image Container */}
                            <div className="relative h-48 bg-gray-50 overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-xs font-bold text-gray-800 uppercase tracking-wide shadow-sm">
                                    {item.category}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-5">
                                <div className="mb-4">
                                    <h3 className="font-bold text-gray-900 text-lg mb-1 leading-tight group-hover:text-red-primary transition-colors">
                                        {item.name}
                                    </h3>
                                    <p className="text-sm text-gray-500 line-clamp-2">
                                        {item.description}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                                    <div>
                                        <p className="text-xs text-gray-400 font-medium">{item.weight}</p>
                                        <p className="text-lg font-bold text-gray-900">₹{item.price}</p>
                                    </div>
                                    <button
                                        className="px-4 py-2 bg-gray-900 text-white rounded-lg font-bold text-sm hover:bg-red-primary transition-colors flex items-center gap-2 active:scale-95"
                                    >
                                        Get Now
                                        <ShoppingBag className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <p className="text-gray-500 mb-4">Looking for complete meal kits instead?</p>
                    <Link
                        href={`/kits/${cuisineSlug}`}
                        className="inline-flex items-center gap-2 text-red-primary font-bold hover:underline"
                    >
                        View {name} Recipe Kits <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>

            <Footer />
        </main>
    );
}
