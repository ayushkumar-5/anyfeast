"use client";

import { ShieldCheck, Truck, Banknote } from "lucide-react";

export default function TrustBanner() {
    return (
        <div className="bg-gray-50 border-b border-gray-100 py-3">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-center md:justify-between items-center gap-4 text-xs md:text-sm font-medium text-gray-600">
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    <span>100% Secure Payments</span>
                </div>
                <div className="hidden md:block w-1 h-1 bg-gray-300 rounded-full" />
                <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-blue-600" />
                    <span>Free Delivery on First Order</span>
                </div>
                <div className="hidden md:block w-1 h-1 bg-gray-300 rounded-full" />
                <div className="flex items-center gap-2">
                    <Banknote className="w-4 h-4 text-yellow-600" />
                    <span>Cash on Delivery Available</span>
                </div>
            </div>
        </div>
    );
}
