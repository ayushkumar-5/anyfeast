"use client";

import { useState } from "react";
import { Search, ChevronDown, Filter, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { motion } from "framer-motion";

const categories = ["All", "Meal Kits", "Spices", "Ready-to-Eat", "Desserts"];

export default function ShopPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [sortBy, setSortBy] = useState("popularity");
    const [searchQuery, setSearchQuery] = useState("");

    // Filter Logic
    const filteredProducts = products
        .filter((product) => {
            const matchesSearch = product.title
                .toLowerCase()
                .includes(searchQuery.toLowerCase());
            const matchesCategory =
                activeCategory === "All" || product.category === activeCategory;
            return matchesSearch && matchesCategory;
        })
        .sort((a, b) => {
            if (sortBy === "price_asc") {
                return (a.discountPrice || a.price) - (b.discountPrice || b.price);
            }
            if (sortBy === "price_desc") {
                return (b.discountPrice || b.price) - (a.discountPrice || a.price);
            }
            // default popularity (rating * reviews approximations)
            return (b.rating * b.reviews) - (a.rating * a.reviews);
        });

    return (
        <main className="min-h-screen bg-[#FFF5F3]/50 flex flex-col">
            <Navbar />

            {/* Compact Hero Section */}
            <section className="relative pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-500 to-orange-400 overflow-hidden text-white">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                            Limited Time Offer
                        </span>
                        <h1 className="text-2xl sm:text-4xl font-serif font-bold mb-2">
                            Get 20% off your first Family Kit!
                        </h1>
                        <p className="text-white/90 font-medium">
                            Use code: <span className="bg-yellow-400 text-red-600 px-2 py-0.5 rounded font-bold border-2 border-dashed border-red-600 ml-1">FEAST20</span>
                        </p>
                    </div>
                    {/* Decorative Image/Element */}
                    <div className="hidden md:block">
                        <button className="bg-white text-red-500 px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform flex items-center gap-2">
                            Shop Now <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Sticky Filter & Sort Bar */}
            <div className="sticky top-[64px] md:top-[80px] z-40 bg-white border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-3">

                        {/* Categories (Horizontal Scroll) */}
                        <div className="w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 scrollbar-hide">
                            <div className="flex items-center gap-2">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeCategory === cat
                                                ? "bg-[#F54748] text-white"
                                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Sort & Search */}
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <div className="relative flex-1 sm:w-48">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-9 pr-4 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-[#F54748] focus:ring-1 focus:ring-[#F54748]"
                                />
                            </div>

                            <div className="relative group shrink-0">
                                <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:border-[#F54748] transition-colors">
                                    <span className="hidden sm:inline text-gray-400 font-normal">Sort by:</span>
                                    {sortBy === "popularity" ? "Popularity" : sortBy === "price_asc" ? "Price: Low to High" : "Price: High to Low"}
                                    <ChevronDown className="w-4 h-4" />
                                </button>
                                {/* Dropdown Menu */}
                                <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-100 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-1 text-left z-50">
                                    <button onClick={() => setSortBy("popularity")} className={`w-full px-4 py-2 text-sm text-left hover:bg-gray-50 ${sortBy === "popularity" ? "text-[#F54748] font-semibold" : "text-gray-700"}`}>Popularity</button>
                                    <button onClick={() => setSortBy("price_asc")} className={`w-full px-4 py-2 text-sm text-left hover:bg-gray-50 ${sortBy === "price_asc" ? "text-[#F54748] font-semibold" : "text-gray-700"}`}>Price: Low to High</button>
                                    <button onClick={() => setSortBy("price_desc")} className={`w-full px-4 py-2 text-sm text-left hover:bg-gray-50 ${sortBy === "price_desc" ? "text-[#F54748] font-semibold" : "text-gray-700"}`}>Price: High to Low</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">{activeCategory} Items</h2>
                    <span className="text-sm text-gray-500">{filteredProducts.length} results</span>
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="h-full"
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Filter className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="font-bold text-lg text-gray-800 mb-2">No products found</h3>
                        <p className="text-gray-500 mb-6">Try adjusting your category or search terms.</p>
                        <button
                            onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
                            className="text-[#F54748] font-bold hover:underline"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>

            <Footer />
        </main>
    );
}
