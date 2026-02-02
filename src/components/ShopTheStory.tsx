"use client";

import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ShopTheStoryProps {
    relatedProductSlug?: string;
}

export default function ShopTheStory({ relatedProductSlug }: ShopTheStoryProps) {
    // If no specific product is linked, default to a best seller or random one
    // In a real app, this logic might be smarter
    const product = products.find(p => p.id === relatedProductSlug) || products[0];

    if (!product) return null;

    return (
        <div className="sticky top-24 space-y-6">
            <div className="bg-red-50 rounded-2xl p-6 border border-red-100">
                <h3 className="font-serif font-bold text-xl mb-2 text-gray-900">Shop the Story</h3>
                <p className="text-sm text-gray-600 mb-6">
                    Inspired by this article? Get all the ingredients delivered to your doorstep.
                </p>

                {/* We use a simplified wrapper or the actual card */}
                <div className="transform scale-95 origin-top">
                    <ProductCard product={product} />
                </div>

                <div className="mt-6 text-center">
                    <Link href="/shop" className="text-red-500 font-bold text-sm hover:underline flex items-center justify-center gap-2">
                        Browse All Kits <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>

            {/* Newsletter Widget (Bonus) */}
            <div className="bg-[#1a1a1a] rounded-2xl p-6 text-white text-center">
                <h3 className="font-bold text-lg mb-2">Join the Inner Circle</h3>
                <p className="text-sm text-gray-400 mb-4">Get chef tips & exclusive recipes weekly.</p>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-sm mb-3 focus:outline-none focus:border-red-500"
                />
                <button className="w-full py-2 bg-red-500 rounded-lg font-bold text-sm hover:bg-red-600 transition-colors">
                    Subscribe
                </button>
            </div>
        </div>
    );
}
