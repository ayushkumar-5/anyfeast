"use client";

import { useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { User, Heart, ShoppingBag, MapPin, LogOut, Save, Plus } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";

export default function ProfilePage() {
    const { user, logout, isLoading } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();
    const initialTab = searchParams.get("tab");

    const [activeTab, setActiveTab] = useState(initialTab === "orders" ? "orders" : "personal");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    // Dietary Preferences
    const [dietType, setDietType] = useState("Non-Veg");
    const [allergies, setAllergies] = useState<string[]>([]);
    const [spicyLevel, setSpicyLevel] = useState(5);

    useEffect(() => {
        if (!isLoading && !user) {
            router.push("/");
        }
        if (user) {
            setName(user.name);
            setEmail(user.email);
            setPhone("+91 98765 43210"); // Mock phone
        }
    }, [user, isLoading, router]);

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
            </div>
        );
    }

    const handleSave = () => {
        alert("Changes saved successfully!");
    };

    const toggleAllergy = (allergy: string) => {
        setAllergies(prev =>
            prev.includes(allergy)
                ? prev.filter(a => a !== allergy)
                : [...prev, allergy]
        );
    };

    const renderContent = () => {
        switch (activeTab) {
            case "active-orders":
            case "orders":
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold mb-6">My Orders</h2>
                        {/* Mock Order Card */}
                        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6">
                            <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden relative shrink-0">
                                <Image src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=200&auto=format&fit=crop" alt="Butter Chicken" fill className="object-cover" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="font-bold text-lg">Classic Butter Chicken Kit</h3>
                                        <p className="text-sm text-gray-500">Order #FST-8821 • Delivered on Jan 28</p>
                                    </div>
                                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Delivered</span>
                                </div>
                                <p className="text-sm text-gray-600 mb-4">Total: ₹599</p>
                                <div className="flex gap-3">
                                    <button className="text-sm font-bold text-red-500 hover:text-red-600 border border-red-200 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors">Reorder</button>
                                    <button className="text-sm font-medium text-gray-500 hover:text-gray-700 px-4 py-2">View Details</button>
                                </div>
                            </div>
                        </div>

                        <div className="text-center py-6 text-gray-400 text-sm">No more past orders.</div>
                    </div>
                );

            case "preference":
                return (
                    <div className="space-y-8">
                        <h2 className="text-2xl font-bold mb-6">Dietary Preferences</h2>

                        {/* Diet Type */}
                        <section>
                            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">I prefer eating</h3>
                            <div className="flex gap-4">
                                {["Veg", "Non-Veg", "Vegan"].map(type => (
                                    <button
                                        key={type}
                                        onClick={() => setDietType(type)}
                                        className={`px-6 py-3 rounded-xl font-bold border-2 transition-all ${dietType === type
                                                ? "border-red-500 bg-red-50 text-red-600 shadow-sm"
                                                : "border-gray-200 text-gray-500 hover:border-red-200"
                                            }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* Allergies */}
                        <section>
                            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-4">Allergies / Restrictions</h3>
                            <div className="flex flex-wrap gap-3">
                                {["Nuts", "Dairy", "Gluten", "Shellfish", "Soy", "Eggs"].map(allergy => (
                                    <button
                                        key={allergy}
                                        onClick={() => toggleAllergy(allergy)}
                                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${allergies.includes(allergy)
                                                ? "bg-red-500 text-white"
                                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                            }`}
                                    >
                                        {allergy}
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* Spicy Slider */}
                        <section>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Spice Tolerance</h3>
                                <span className="text-red-500 font-bold">
                                    {spicyLevel <= 3 ? "Mild" : spicyLevel <= 7 ? "Medium" : "Hot 🔥"}
                                </span>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="10"
                                value={spicyLevel}
                                onChange={(e) => setSpicyLevel(parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500"
                            />
                            <div className="flex justify-between text-xs text-gray-400 mt-2">
                                <span>Mild</span>
                                <span>Extra Hot</span>
                            </div>
                        </section>

                        <button onClick={handleSave} className="w-full sm:w-auto px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2">
                            <Save className="w-4 h-4" /> Save Preferences
                        </button>
                    </div>
                );

            case "address":
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold mb-6">Manage Addresses</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Access Card 1 */}
                            <div className="p-6 rounded-2xl border border-gray-200 hover:border-red-300 transition-colors bg-white shadow-sm relative group">
                                <div className="absolute top-4 right-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span className="text-xs font-bold cursor-pointer hover:underline">Edit</span>
                                </div>
                                <h3 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-red-500" /> Home
                                </h3>
                                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                                    Flat 402, Sunshine Apartments,<br />
                                    Indiranagar, Bangalore, 560038
                                </p>
                                <span className="px-2 py-1 bg-gray-100 text-gray-500 text-[10px] font-bold uppercase rounded">Default</span>
                            </div>

                            {/* New Address Button */}
                            <button className="p-6 rounded-2xl border-2 border-dashed border-gray-300 hover:border-red-400 hover:bg-red-50/30 transition-all flex flex-col items-center justify-center text-gray-400 hover:text-red-500 min-h-[160px]">
                                <Plus className="w-8 h-8 mb-2" />
                                <span className="font-medium">Add New Address</span>
                            </button>
                        </div>
                    </div>
                );

            case "personal":
            default:
                return (
                    <div className="space-y-6 max-w-lg">
                        <h2 className="text-2xl font-bold mb-6">Personal Information</h2>

                        <div className="flex items-center gap-6 mb-8">
                            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-gray-200">
                                <Image src={user.avatar} alt={user.name} width={80} height={80} className="object-cover w-full h-full" />
                            </div>
                            <button className="text-sm font-semibold text-red-500 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors">
                                Change Photo
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                                />
                            </div>
                        </div>

                        <button onClick={handleSave} className="px-8 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mt-4">
                            <Save className="w-4 h-4" /> Save Changes
                        </button>
                    </div>
                );
        }
    };

    return (
        <main className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
                <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8">Account Settings</h1>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar */}
                    <aside className="w-full lg:w-72 shrink-0">
                        <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 sticky top-24">
                            <nav className="space-y-1">
                                {[
                                    { id: "personal", label: "Personal Info", icon: User },
                                    { id: "preference", label: "Dietary Preferences", icon: Heart },
                                    { id: "orders", label: "My Orders", icon: ShoppingBag },
                                    { id: "address", label: "Manage Addresses", icon: MapPin },
                                ].map(item => (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveTab(item.id)}
                                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === item.id
                                                ? "bg-red-50 text-red-600 shadow-sm"
                                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                            }`}
                                    >
                                        <item.icon className="w-4.5 h-4.5" />
                                        {item.label}
                                    </button>
                                ))}
                            </nav>

                            <div className="mt-6 pt-6 border-t border-gray-100 px-4">
                                <button
                                    onClick={logout}
                                    className="flex w-full items-center gap-3 text-sm font-medium text-gray-500 hover:text-red-600 transition-colors"
                                >
                                    <LogOut className="w-4.5 h-4.5" /> Sign Out
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Content Area */}
                    <div className="flex-1 bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100 min-h-[600px]">
                        {renderContent()}
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
