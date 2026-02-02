"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import BlogCard from "@/components/BlogCard";
import { blogs } from "@/data/blogs";

const categories = ["All", "Festivals", "Health", "Tips", "Culture", "Global Flavors", "Beginners", "Family"];

export default function BlogPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    const featuredPost = blogs[0]; // Assume first one is featured for now
    const filteredPosts = blogs.filter((post, index) => {
        // Skip the featured post in the grid list if active category is ALL
        // If filtering, show matched posts regardless of if they were featured
        if (activeCategory === "All" && index === 0) return false;

        return activeCategory === "All" || post.category === activeCategory;
    });

    return (
        <main className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h1 className="text-4xl sm:text-6xl font-serif font-bold text-gray-900 mb-4">
                        Kitchen Stories & <br /> Culinary Secrets
                    </h1>
                    <p className="text-lg text-gray-500">
                        Explore recipes, culture, and chef tips to elevate your home cooking.
                    </p>
                </div>

                {/* Featured Post (Only show on 'All' view) */}
                {activeCategory === "All" && (
                    <div className="mb-16">
                        <BlogCard post={featuredPost} featured={true} />
                    </div>
                )}

                {/* Filters */}
                <div className="mb-10 overflow-x-auto pb-2 scrollbar-hide">
                    <div className="flex items-center gap-3 md:justify-center min-w-max px-4">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat
                                        ? "bg-red-500 text-white shadow-md scale-105"
                                        : "bg-white text-gray-600 border border-gray-200 hover:border-red-300 hover:text-red-500"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post) => (
                        <BlogCard key={post.slug} post={post} />
                    ))}
                </div>

                {filteredPosts.length === 0 && (
                    <div className="text-center py-20 text-gray-500">
                        No stories found in this category yet.
                    </div>
                )}

            </section>

            <Footer />
        </main>
    );
}
