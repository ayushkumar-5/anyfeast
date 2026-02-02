"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { getOccasion } from "@/lib/occasions";
import { motion } from "framer-motion";
import { ChevronRight, Sparkles } from "lucide-react";

export default function OccasionPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const occasion = getOccasion(slug);

    if (!occasion) {
        notFound();
    }

    // Filter products to show "Special Edition" (mocking by taking first 4)
    // In a real app, this would filter by an 'occasion' or 'tags' field
    const specialKits = products.slice(0, 4);

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Dynamic Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden mt-16 sm:mt-20">
                <div className="absolute inset-0 z-0">
                    <Image
                        src={occasion.heroImage}
                        alt={occasion.title}
                        fill
                        className="object-cover brightness-[0.6]"
                        priority
                    />
                </div>

                {/* Decorative Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-10" />

                <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-sm font-semibold tracking-wider text-yellow-300 mb-4">
                            <Sparkles className="w-4 h-4" />
                            LIMITED EDITION RECIPE KITS
                        </span>
                        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold leading-tight mb-4 text-shadow-lg">
                            {occasion.title}
                        </h1>
                        <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed font-light">
                            {occasion.description}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Featured Kits Grid */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                    <div>
                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">
                            Curated for {occasion.title}
                        </h2>
                        <p className="text-gray-500">
                            Exclusive recipe kits available only for this season.
                        </p>
                    </div>
                    <Link
                        href="/shop"
                        className="flex items-center gap-2 text-red-500 font-bold hover:gap-3 transition-all"
                    >
                        View All Kits <ChevronRight className="w-5 h-5" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {specialKits.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ProductCard
                                product={{
                                    ...product,
                                    isNew: true, // Force "New" badge for visual effect
                                    isBestSeller: false // Limit badges
                                }}
                            />
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Value Proposition Strip */}
            <section className="bg-red-50/50 border-y border-red-100 py-16">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="space-y-3">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-500 mx-auto mb-4">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </div>
                        <h3 className="font-bold text-gray-900">Pre-Portioned Ingredients</h3>
                        <p className="text-sm text-gray-600">Zero food waste. We send exactly what you need for the feast.</p>
                    </div>
                    <div className="space-y-3">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-500 mx-auto mb-4">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="font-bold text-gray-900">Unbox & Cook in Minutes</h3>
                        <p className="text-sm text-gray-600">Spend less time prepping and more time celebrating with family.</p>
                    </div>
                    <div className="space-y-3">
                        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-500 mx-auto mb-4">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="font-bold text-gray-900">Authentic Recipes</h3>
                        <p className="text-sm text-gray-600">Traditional flavors curated by expert chefs for every occasion.</p>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
