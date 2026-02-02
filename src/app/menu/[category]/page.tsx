"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { Star, Clock, Filter, ChevronDown, ShoppingCart, ArrowLeft, ShoppingBag } from "lucide-react";
import { getProductsByCategory } from "../../../lib/menu-data";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/sections/Footer";
import Link from "next/link";

export default function MenuCategoryPage() {
    const params = useParams();
    const category = (params?.category as string) || "all";

    // Get products based on category
    const products = getProductsByCategory(category);

    // Capitalize title
    const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);
    const isOffers = category === "offers";

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <main className="flex-grow pt-28 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Breadcrumb / Back */}
                    <div className="mb-6">
                        <Link href="/" className="inline-flex items-center text-gray-500 hover:text-red-primary transition-colors text-sm font-medium">
                            <ArrowLeft className="w-4 h-4 mr-1" />
                            Back to Home
                        </Link>
                    </div>

                    {/* Dynamic Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 font-serif">
                            {categoryTitle} Menu
                        </h1>

                        {isOffers && (
                            <div className="inline-flex items-center gap-2 bg-red-100 text-red-600 px-4 py-2 rounded-full mt-2 border border-red-200">
                                <span className="text-lg">🔥</span>
                                <span className="font-semibold text-sm">Limited Time Deals - Grab them before they're gone!</span>
                            </div>
                        )}
                    </div>

                    {/* Filter Bar */}
                    <div className="flex flex-wrap gap-4 items-center justify-between mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 text-gray-700 font-medium">
                            <Filter className="w-5 h-5 text-gray-400" />
                            <span>Filters</span>
                        </div>

                        <div className="flex gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 border border-gray-200 transition-colors">
                                Sort by Price
                                <ChevronDown className="w-4 h-4 text-gray-400" />
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 border border-gray-200 transition-colors">
                                Diet Preference
                                <ChevronDown className="w-4 h-4 text-gray-400" />
                            </button>
                        </div>
                    </div>

                    {/* Product Grid */}
                    {products.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                            {products.map((product) => (
                                <article
                                    key={product.id}
                                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 flex flex-col group"
                                >
                                    {/* Image Container */}
                                    <div className="relative aspect-square overflow-hidden bg-gray-100">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />

                                        {/* Discount Badge */}
                                        {product.originalPrice && (
                                            <div className="absolute top-3 left-3 bg-red-primary text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                                                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                                            </div>
                                        )}

                                        {/* Like Button (Optional visual) */}
                                        <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-primary transition-colors shadow-sm opacity-0 group-hover:opacity-100">
                                            <span className="sr-only">Like</span>
                                            <Star className="w-4 h-4" />
                                        </button>
                                    </div>

                                    {/* Content */}
                                    <div className="p-4 flex flex-col flex-grow">
                                        <div className="flex items-center gap-2 mb-2">
                                            {/* Prep Time */}
                                            <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-md">
                                                <Clock className="w-3 h-3" />
                                                {product.prepTime}
                                            </div>

                                            {/* Rating */}
                                            <div className="flex items-center gap-1 text-xs text-amber-500 font-bold ml-auto">
                                                <Star className="w-3 h-3 fill-current" />
                                                {product.rating} <span className="text-gray-400 font-normal">({product.reviews})</span>
                                            </div>
                                        </div>

                                        <h3 className="font-bold text-gray-900 text-lg mb-1 leading-tight line-clamp-1" title={product.name}>
                                            {product.name}
                                        </h3>

                                        {/* Tags */}
                                        <div className="flex flex-wrap gap-1 mb-3">
                                            {product.tags.slice(0, 2).map(tag => (
                                                <span key={tag} className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="mt-auto pt-3 flex items-center justify-between border-t border-gray-50">
                                            <div className="flex flex-col">
                                                {product.originalPrice && (
                                                    <span className="text-xs text-gray-400 line-through decoration-red-400">
                                                        ₹{product.originalPrice}
                                                    </span>
                                                )}
                                                <span className="text-xl font-extrabold text-gray-900">
                                                    ₹{product.price}
                                                </span>
                                            </div>

                                            <button
                                                className="bg-red-primary hover:bg-red-600 text-white p-2.5 rounded-full shadow-sm shadow-red-200 hover:shadow-red-300 transform active:scale-95 transition-all flex items-center justify-center"
                                                title="Add to Cart"
                                            >
                                                <ShoppingCart className="w-5 h-5" />
                                            </button>
                                        </div>

                                        <button className="w-full mt-3 py-2 bg-gray-900 text-white text-sm font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                                            Get Now
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                <ShoppingBag className="w-8 h-8 text-gray-400" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-1">No items found</h3>
                            <p className="text-gray-500 max-w-sm mx-auto">
                                We couldn't find any items in the "{category}" category. Try checking our Special Offers!
                            </p>
                            <Link href="/menu/offers" className="inline-block mt-4 text-red-primary font-bold hover:underline">
                                View Special Offers
                            </Link>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}
