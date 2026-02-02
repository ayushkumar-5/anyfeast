"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import {
    Flame,
    UtensilsCrossed,
    Coffee,
    Cookie,
    Zap,
    Candy,
    ChevronLeft,
    Search,
    ShoppingCart,
    Utensils,
    Circle,
    Grape,
    Soup,
    CupSoda,
    Leaf,
    Fish,
    Info
} from "lucide-react";
import { kitsData } from "@/lib/kits-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";

// Icon mapping
const iconMap: Record<string, any> = {
    UtensilsCrossed,
    Flame,
    Bowl: Soup, // Using Soup for Bowl if Bowl isn't available
    Cookie,
    Zap,
    Candy,
    Utensils,
    Circle,
    Grape,
    Soup,
    Cup: CupSoda,
    Leaf,
    Fish,
    Wrap: Utensils // Fallback for Wrap
};

export default function CuisineKitsPage() {
    const params = useParams();
    const cuisineSlug = (params?.cuisine as string)?.toLowerCase();
    const [activeCategory, setActiveCategory] = useState("all");

    const cuisineData = kitsData[cuisineSlug];

    if (!cuisineData) {
        return (
            <div className="min-h-screen flex items-center justify-center flex-col gap-4">
                <h1 className="text-2xl font-bold">Cuisine Not Found</h1>
                <Link href="/" className="text-red-primary hover:underline">Go Home</Link>
            </div>
        );
    }

    const { label, categories, products } = cuisineData;

    const filteredKits = activeCategory === "all"
        ? products
        : products.filter(kit => kit.category === activeCategory);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <main className="flex-grow pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                {/* Header with Title and Search */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-3 self-start sm:self-auto">
                        <Link href="/" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <ChevronLeft className="w-6 h-6 text-gray-600" />
                        </Link>
                        <h1 className="text-2xl sm:text-3xl font-bold font-serif text-gray-900">
                            {label} Recipe Kits
                        </h1>
                    </div>

                    <div className="relative w-full sm:w-80">
                        <input
                            type="text"
                            placeholder={`Search ${label} kits...`}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:border-red-primary focus:ring-1 focus:ring-red-primary outline-none transition-all"
                        />
                        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    </div>
                </div>

                {/* Categories Scroller */}
                <div className="mb-10">
                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                        {categories.map((cat) => {
                            const Icon = iconMap[cat.icon] || UtensilsCrossed;
                            return (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveCategory(cat.id)}
                                    className={`
                    flex flex-col items-center gap-3 min-w-[100px] p-4 rounded-xl border transition-all duration-200 bg-white
                    ${activeCategory === cat.id
                                            ? 'border-red-primary shadow-md scale-105'
                                            : 'border-transparent hover:border-gray-200 hover:shadow-sm shadow-sm'}
                  `}
                                >
                                    <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center transition-colors
                    ${activeCategory === cat.id ? 'bg-red-50 text-red-primary' : 'bg-gray-50 text-gray-500'}
                  `}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <span className={`text-sm font-medium ${activeCategory === cat.id ? 'text-red-primary' : 'text-gray-600'}`}>
                                        {cat.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredKits.map((kit) => (
                        <div
                            key={kit.id}
                            className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col"
                        >
                            <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                                <Image
                                    src={kit.image}
                                    alt={kit.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-gray-600">
                                    Kit
                                </div>
                            </div>

                            <div className="p-4 flex flex-col flex-grow">
                                <p className="text-xs font-semibold text-green-600 mb-1 uppercase tracking-wide">
                                    {kit.brand}
                                </p>
                                <h3 className="font-bold text-gray-900 mb-1 line-clamp-2 min-h-[1.5rem] group-hover:text-red-primary transition-colors">
                                    {kit.title}
                                </h3>
                                <p className="text-xs text-gray-500 mb-4">{kit.weight}</p>

                                <div className="mt-auto flex items-center justify-between">
                                    <span className="text-lg font-bold text-gray-900">
                                        ₹{kit.price}
                                    </span>

                                    <Link
                                        href={`/shop/${kit.id}`}
                                        className="px-6 py-1.5 rounded-lg border border-red-primary text-red-primary font-bold text-sm hover:bg-red-primary hover:text-white transition-all active:scale-95 flex items-center gap-1"
                                    >
                                        Get Now
                                        <ShoppingCart className="w-3 h-3" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredKits.length === 0 && (
                    <div className="text-center py-20">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">No kits found</h3>
                        <p className="text-gray-500">Try selecting a different category.</p>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}
