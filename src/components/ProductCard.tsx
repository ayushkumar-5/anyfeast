"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Star, ShoppingCart, Plus, Minus } from "lucide-react";
import { Product } from "@/data/products";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const [isSubscribed, setIsSubscribed] = useState(false);

    const handleAddToCart = () => {
        const type = isSubscribed ? "Subscription" : "One-time purchase";
        alert(`Added ${product.title} to cart (${type})`);
    };

    const finalPrice = product.discountPrice || product.price;
    const subscriptionPrice = Math.floor(finalPrice * 0.85);

    return (
        <article className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100">
            {/* Image Area */}
            <div className="relative aspect-square overflow-hidden bg-gray-50">
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.isBestSeller && (
                        <span className="bg-yellow-400 text-black text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
                            Best Seller
                        </span>
                    )}
                    {product.isNew && (
                        <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-sm">
                            New
                        </span>
                    )}
                </div>

                {/* Wishlist Button */}
                <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm transition-colors text-gray-400 hover:text-red-500">
                    <Heart className="w-4 h-4" />
                </button>

                {/* Veg/Non-Veg Indicator */}
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md shadow-sm">
                    <div className={`w-3 h-3 border border-gray-400 p-[1px] flex items-center justify-center ${product.isVeg ? "border-green-600" : "border-red-600"}`}>
                        <div className={`w-full h-full rounded-full ${product.isVeg ? "bg-green-600" : "bg-red-600"}`} />
                    </div>
                </div>
            </div>

            {/* Info Area */}
            <div className="p-4 flex flex-col flex-1">
                {/* Rating */}
                <div className="flex items-center gap-1 mb-1">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-bold text-gray-800">{product.rating}</span>
                    <span className="text-xs text-gray-400">({product.reviews})</span>
                </div>

                {/* Title */}
                <h3 className="font-bold text-gray-900 text-base leading-snug mb-2 line-clamp-2">
                    {product.title}
                </h3>

                {/* Pricing */}
                <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-lg font-bold text-[#F54748]">
                        ₹{isSubscribed ? subscriptionPrice : finalPrice}
                    </span>
                    {(product.discountPrice || isSubscribed) && (
                        <span className="text-xs text-gray-400 line-through">
                            ₹{product.price}
                        </span>
                    )}
                </div>

                {/* Subscribe Toggle */}
                <div
                    className="mt-auto mb-4 bg-gray-50 p-2 rounded-lg cursor-pointer border border-transparent hover:border-gray-200 transition-colors"
                    onClick={() => setIsSubscribed(!isSubscribed)}
                >
                    <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${isSubscribed ? "border-[#F54748] bg-[#F54748]" : "border-gray-300 bg-white"}`}>
                            {isSubscribed && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                        </div>
                        <div className="flex-1">
                            <p className="text-xs font-semibold text-gray-800">Subscribe & Save 15%</p>
                            <p className="text-[10px] text-gray-500">Get it every month</p>
                        </div>
                    </div>
                </div>

                {/* Add to Cart Button */}
                <button
                    onClick={handleAddToCart}
                    className="w-full py-2.5 bg-[#F54748] hover:bg-red-600 text-white font-semibold rounded-xl transition-colors shadow-md shadow-red-100 flex items-center justify-center gap-2 text-sm"
                >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                </button>
            </div>
        </article>
    );
}
