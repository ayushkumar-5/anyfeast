"use client";

import { useState } from "react";
import Link from "next/link";
import {
    User,
    Package,
    MapPin,
    CreditCard,
    Settings,
    LogOut,
    ShoppingBag,
    ChevronRight,
    RotateCcw
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";

// Mock Orders Data
const mockOrders = [
    {
        id: "#ORD-7752",
        date: "Oct 24, 2024",
        total: 399,
        status: "Delivered",
        items: ["Chicken Tikka Masala Kit", "Garlic Naan Mix"],
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=100&q=80"
    },
    {
        id: "#ORD-7701",
        date: "Sep 12, 2024",
        total: 850,
        status: "Delivered",
        items: ["Hyderabadi Biryani Kit", "Raita Mix", "Gulab Jamun Kit"],
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=100&q=80"
    }
];

export default function OrdersPage() {
    const [activeTab] = useState("orders");
    const [orders] = useState(mockOrders); // Toggle this to [] to test empty state

    const sidebarItems = [
        { id: "profile", label: "My Profile", icon: User, href: "/profile" },
        { id: "orders", label: "My Orders", icon: Package, href: "/profile/orders" },
        { id: "addresses", label: "Addresses", icon: MapPin, href: "/profile/addresses" },
        { id: "payments", label: "Payments", icon: CreditCard, href: "/profile/payments" },
        { id: "settings", label: "Settings", icon: Settings, href: "/profile/settings" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <main className="flex-grow pt-28 pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-3xl font-bold font-serif text-gray-900 mb-8">My Account</h1>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Sidebar */}
                        <aside className="lg:col-span-1">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                <div className="p-6 border-b border-gray-100 flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                                        <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" alt="User" className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">Ayush G.</p>
                                        <p className="text-xs text-gray-500">ayush@example.com</p>
                                    </div>
                                </div>
                                <nav className="p-2">
                                    {sidebarItems.map((item) => {
                                        const isActive = activeTab === item.id;
                                        return (
                                            <Link
                                                key={item.id}
                                                href={item.href}
                                                className={`
                          flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium text-sm mb-1
                          ${isActive ? 'bg-red-50 text-red-primary' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                        `}
                                            >
                                                <item.icon className="w-5 h-5" />
                                                {item.label}
                                            </Link>
                                        );
                                    })}
                                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-primary transition-colors font-medium text-sm mt-4 text-left">
                                        <LogOut className="w-5 h-5" />
                                        Sign Out
                                    </button>
                                </nav>
                            </div>
                        </aside>

                        {/* Main Content */}
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[500px] p-6 sm:p-8">
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Orders</h2>

                                {orders.length > 0 ? (
                                    <div className="space-y-6">
                                        {orders.map((order) => (
                                            <div key={order.id} className="border border-gray-200 rounded-xl p-4 sm:p-6 flex flex-col sm:flex-row gap-6 hover:shadow-md transition-shadow bg-white">
                                                <div className="w-20 h-20 rounded-lg bg-gray-100 relative overflow-hidden shrink-0 border border-gray-100">
                                                    <img src={order.image} alt="Order Thumbnail" className="w-full h-full object-cover" />
                                                </div>

                                                <div className="flex-grow">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <div>
                                                            <h3 className="font-bold text-gray-900 text-lg">{order.items[0]} {order.items.length > 1 && `+ ${order.items.length - 1} more`}</h3>
                                                            <p className="text-sm text-gray-500">Order {order.id} • {order.date}</p>
                                                        </div>
                                                        <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                                            {order.status}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center justify-between mt-4">
                                                        <p className="font-bold text-gray-900">Total: ₹{order.total}</p>
                                                        <div className="flex gap-3">
                                                            <button className="text-sm font-semibold text-red-primary hover:underline">
                                                                View Details
                                                            </button>
                                                            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-primary rounded-lg text-sm font-bold hover:bg-red-100 transition-colors">
                                                                <RotateCcw className="w-4 h-4" />
                                                                Reorder
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-[400px] text-center">
                                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                                            <ShoppingBag className="w-10 h-10 text-gray-300" />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">No Past Orders</h3>
                                        <p className="text-gray-500 max-w-sm mb-8">You haven't ordered anything yet. Start exploring our recipe kits!</p>
                                        <Link
                                            href="/kits/indian"
                                            className="px-8 py-3 bg-green-600 text-white font-bold rounded-xl shadow-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                                        >
                                            Start Shopping <ChevronRight className="w-5 h-5" />
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
