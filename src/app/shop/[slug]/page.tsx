"use client";

import { useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
    Clock,
    Flame,
    Utensils,
    ChevronLeft,
    Plus,
    Minus,
    Play,
    ShoppingCart,
    Star
} from "lucide-react";
import { kitsData } from "@/lib/kits-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";

const getKitAndCuisine = (slug: string) => {
    for (const [key, data] of Object.entries(kitsData)) {
        const found = data.products.find(p => p.id === slug);
        if (found) return { kit: found, cuisine: key };
    }
    return { kit: undefined, cuisine: undefined };
};

export default function ShopProductPage() {
    const params = useParams();
    const router = useRouter();
    const slug = params?.slug as string;

    const { kit, cuisine } = getKitAndCuisine(slug);

    // ingredient quantities state
    const [quantities, setQuantities] = useState<Record<number, number>>({});

    if (!kit || !cuisine) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900">Kit Not Found</h1>
                    <button
                        onClick={() => router.back()}
                        className="mt-4 text-red-primary hover:underline"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    // Cross sell items (excluding current kit) from the same cuisine
    const relatedKits = kitsData[cuisine].products.filter(k => k.id !== kit.id).slice(0, 4);

    const handleQtyChange = (index: number, change: number) => {
        setQuantities(prev => {
            const current = prev[index] || 1;
            const newQty = Math.max(0, current + change);
            return { ...prev, [index]: newQty };
        });
    };

    const getQty = (index: number) => quantities[index] !== undefined ? quantities[index] : 1;

    const totalPrice = (kit.ingredients || []).reduce((acc, ing, idx) => {
        return acc + (ing.price * getQty(idx));
    }, 0);

    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <main className="pt-24 pb-16">
                {/* Navigation Breadcrumb */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
                    <Link
                        href={`/kits/${cuisine}`}
                        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors text-sm font-medium"
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Back to {kitsData[cuisine].label}
                    </Link>
                </div>

                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                        {/* Left: Image */}
                        <div className="relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-square bg-gray-100 shadow-lg">
                            <Image
                                src={kit.image}
                                alt={kit.title}
                                fill
                                className="object-cover hover:scale-105 transition-transform duration-700"
                                priority
                            />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-sm font-bold text-gray-800 shadow-sm">
                                In Stock
                            </div>
                        </div>

                        {/* Right: Details */}
                        <div className="flex flex-col h-full justify-center">
                            <div className="mb-2 flex items-center gap-2">
                                <span className="text-red-primary font-bold uppercase tracking-wider text-xs bg-red-50 px-2 py-1 rounded">{kit.brand}</span>
                                <div className="flex items-center gap-1 text-yellow-500 text-sm font-medium">
                                    <Star className="w-4 h-4 fill-current" />
                                    4.9 (120 reviews)
                                </div>
                            </div>

                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 font-serif mb-6 leading-tight">
                                {kit.title}
                            </h1>

                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                {kit.description || "Experience the authentic taste of homemade goodness with our curated meal kit."}
                            </p>

                            <div className="grid grid-cols-3 gap-4 mb-8">
                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                                    <Clock className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                                    <p className="font-bold text-gray-900">{kit.time || "30m"}</p>
                                    <p className="text-xs text-gray-500 uppercase tracking-wide">Prep Time</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                                    <Flame className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                                    <p className="font-bold text-gray-900">{kit.calories || "400kcal"}</p>
                                    <p className="text-xs text-gray-500 uppercase tracking-wide">Energy</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-center">
                                    <Utensils className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                                    <p className="font-bold text-gray-900">{kit.ingredients ? kit.ingredients.length : 5} items</p>
                                    <p className="text-xs text-gray-500 uppercase tracking-wide">Included</p>
                                </div>
                            </div>

                            <div className="p-6 bg-green-50 rounded-2xl border border-green-100">
                                <div className="flex justify-between items-center mb-4">
                                    <div>
                                        <p className="text-sm text-green-700 font-medium">Total Kit Price</p>
                                        <p className="text-3xl font-bold text-green-800">₹{totalPrice > 0 ? totalPrice : kit.price}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-green-600 mb-1">Save 15% with kit</p>
                                        <p className="text-xs text-gray-500 line-through">₹{Math.round(kit.price * 1.2)}</p>
                                    </div>
                                </div>
                                <button className="w-full py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-lg shadow-green-200 shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2">
                                    <ShoppingCart className="w-5 h-5" />
                                    Add Ingredients to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Ingredients Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
                    <h2 className="text-2xl font-bold font-serif text-gray-900 mb-8 border-b pb-4">Key Ingredients</h2>
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                        <div className="grid grid-cols-1 divide-y divide-gray-100">
                            {kit.ingredients && kit.ingredients.length > 0 ? (
                                kit.ingredients.map((ing, idx) => (
                                    <div key={idx} className="p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6 group hover:bg-gray-50 transition-colors">
                                        <div className="w-20 h-20 bg-gray-100 rounded-xl relative overflow-hidden shrink-0 border border-gray-200">
                                            <Image src={ing.image} alt={ing.name} fill className="object-cover" />
                                        </div>

                                        <div className="flex-grow text-center sm:text-left">
                                            <h3 className="font-bold text-gray-900 text-lg">{ing.name}</h3>
                                            <p className="text-gray-500 text-sm">{ing.weight} pack</p>
                                        </div>

                                        <div className="flex items-center gap-8 w-full sm:w-auto justify-between sm:justify-end">
                                            <p className="font-bold text-gray-900 text-lg w-20 text-right">₹{ing.price}</p>

                                            <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
                                                <button
                                                    onClick={() => handleQtyChange(idx, -1)}
                                                    className="w-8 h-8 flex items-center justify-center rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors disabled:opacity-50"
                                                    disabled={getQty(idx) === 0}
                                                >
                                                    <Minus className="w-4 h-4" />
                                                </button>
                                                <span className="font-bold text-gray-900 w-6 text-center">{getQty(idx)}</span>
                                                <button
                                                    onClick={() => handleQtyChange(idx, 1)}
                                                    className="w-8 h-8 flex items-center justify-center rounded-md bg-green-500 hover:bg-green-600 text-white transition-colors shadow-sm"
                                                >
                                                    <Plus className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-gray-500 italic">
                                    Ingredients detailed list coming soon for this kit.
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Cooking Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                        {/* Video Placeholder */}
                        <div>
                            <h2 className="text-2xl font-bold font-serif text-gray-900 mb-6">Watch How to Make It</h2>
                            <div className="relative aspect-video bg-gray-900 rounded-3xl overflow-hidden shadow-xl group cursor-pointer">
                                <Image
                                    src={kit.image}
                                    alt="Video Thumbnail"
                                    fill
                                    className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-20 h-20 bg-red-primary rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Steps */}
                        <div>
                            <h2 className="text-2xl font-bold font-serif text-gray-900 mb-6">Cooking Instructions</h2>
                            <div className="space-y-6">
                                {kit.steps && kit.steps.length > 0 ? (
                                    kit.steps.map((step, idx) => (
                                        <div key={idx} className="flex gap-4">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-red-50 text-red-primary font-bold flex items-center justify-center border border-red-100">
                                                {idx + 1}
                                            </div>
                                            <p className="text-gray-700 text-lg leading-relaxed pt-1.5 font-medium">
                                                {step}
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500 italic">Instructions coming soon.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Cross Sell */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold font-serif text-gray-900">Same Ingredients, New Dishes</h2>
                        <Link href={`/kits/${cuisine}`} className="text-red-primary font-semibold hover:underline flex items-center gap-1">
                            View All <ChevronLeft className="w-4 h-4 rotate-180" />
                        </Link>
                    </div>

                    <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
                        {relatedKits.map((related) => (
                            <Link href={`/shop/${related.id}`} key={related.id} className="min-w-[280px] group">
                                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all h-full flex flex-col">
                                    <div className="relative aspect-[4/3] bg-gray-100">
                                        <Image
                                            src={related.image}
                                            alt={related.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="p-5 flex flex-col flex-grow">
                                        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2">{related.title}</h3>
                                        <div className="mt-auto flex items-center justify-between text-sm">
                                            <span className="text-gray-500">{related.weight}</span>
                                            <span className="text-red-primary font-bold">₹{related.price}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}
