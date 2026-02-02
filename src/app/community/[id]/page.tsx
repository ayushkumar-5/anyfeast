"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { communities, getCommunity, Post } from "@/data/communities";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { Heart, MessageCircle, Share2, MoreHorizontal, ChefHat, Users, Flame, Award, ArrowLeft, ArrowRight, Camera } from "lucide-react";
import { motion } from "framer-motion";

export default function CommunityPage() {
    const params = useParams();
    const id = params?.id as string;
    const community = getCommunity(id);
    const [isJoined, setIsJoined] = useState(false);
    const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

    if (!community) {
        return (
            <main className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Community Not Found</h1>
                    <Link href="/" className="text-[#F54748] hover:underline">Return Home</Link>
                </div>
            </main>
        );
    }

    const toggleLike = (postId: string) => {
        const newLikedPosts = new Set(likedPosts);
        if (newLikedPosts.has(postId)) {
            newLikedPosts.delete(postId);
        } else {
            newLikedPosts.add(postId);
        }
        setLikedPosts(newLikedPosts);
    };

    return (
        <main className="min-h-screen bg-gray-100 font-sans">
            <Navbar />

            {/* Header Section */}
            <header className="bg-white shadow-sm pt-20">
                {/* Cover Image */}
                <div className="relative h-64 md:h-80 w-full bg-gray-200">
                    <Image
                        src={community.coverImage}
                        alt="Cover"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    <div className="absolute bottom-0 left-0 w-full p-6 md:p-8">
                        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-end justify-between gap-6">
                            <div className="text-white">
                                <h1 className="text-4xl md:text-5xl font-bold font-serif mb-2 shadow-sm">{community.title}</h1>
                                <div className="flex items-center gap-4 text-sm md:text-base font-medium opacity-90">
                                    <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {community.memberCount.toLocaleString()} Members</span>
                                    <span>•</span>
                                    <span>{community.posts.length + 120} Posts today</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setIsJoined(!isJoined)}
                                    className={`px-6 py-2.5 rounded-full font-bold transition-all ${isJoined
                                        ? "bg-gray-200 text-gray-800 hover:bg-gray-300"
                                        : "bg-white text-gray-900 hover:bg-gray-100"
                                        }`}
                                >
                                    {isJoined ? "Joined" : "+ Join Community"}
                                </button>
                              
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Sticky CTA for Kit */}
                <div className="md:hidden border-t border-gray-100 p-4 bg-white flex items-center justify-between sticky top-[60px] z-40 shadow-sm">
                    <div className="font-bold text-gray-900 text-sm">Cook like a pro</div>
                    <Link
                        href={`/kits/${community.kitSlug}`}
                        className="px-4 py-2 rounded-full bg-[#F54748] text-white text-sm font-bold flex items-center gap-2"
                    >
                        Get {community.kitName} <ArrowRight className="w-3 h-3" />
                    </Link>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Main Feed */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Prompt to Post */}
                        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4 items-center">
                            <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
                            <input
                                type="text"
                                placeholder="Share your culinary masterpiece..."
                                className="flex-1 bg-gray-50 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#F54748]/20 transition-all cursor-pointer hover:bg-gray-100"
                            />
                            <button className="p-2 text-gray-400 hover:text-[#F54748]">
                                <Camera className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Pinned/Featured Post (Mock) */}
                        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                            <div className="p-4 flex items-center justify-between border-b border-gray-50 bg-[#FFF5F5]">
                                <div className="flex items-center gap-2 text-[#F54748] font-bold text-xs uppercase tracking-wide">
                                    <Flame className="w-4 h-4" /> Featured Recipe
                                </div>
                            </div>
                            <div className="flex p-4 gap-4">
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg mb-1">{community.kitName} Instructions</h3>
                                    <p className="text-gray-600 text-sm mb-3">Master the art of cooking this dish with our step-by-step video guide.</p>
                                    <button className="text-[#F54748] text-sm font-bold hover:underline">Watch Video</button>
                                </div>
                                <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 relative overflow-hidden">
                                    <Image src={community.image} alt="Kit" fill className="object-cover" />
                                </div>
                            </div>
                        </div>

                        {/* User Posts */}
                        {community.posts.map(post => (
                            <motion.div
                                key={post.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
                            >
                                {/* Post Header */}
                                <div className="p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full relative overflow-hidden bg-gray-100">
                                            <Image src={post.userAvatar} alt={post.user} fill className="object-cover" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-gray-900 text-sm">{post.user}</div>
                                            <div className="text-xs text-gray-400">{post.timestamp}</div>
                                        </div>
                                    </div>
                                    <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal className="w-5 h-5" /></button>
                                </div>

                                {/* Caption */}
                                <div className="px-4 pb-3">
                                    <p className="text-gray-800 text-sm leading-relaxed">{post.caption}</p>
                                </div>

                                {/* Image */}
                                <div className="relative aspect-[4/3] bg-gray-100">
                                    <Image src={post.image} alt="Food Post" fill className="object-cover" />
                                </div>

                                {/* Actions */}
                                <div className="p-4 border-t border-gray-50 flex items-center justify-between">
                                    <div className="flex items-center gap-6">
                                        <button
                                            onClick={() => toggleLike(post.id)}
                                            className="flex items-center gap-2 text-gray-500 hover:text-[#F54748] transition-colors group"
                                        >
                                            <Heart className={`w-6 h-6 ${likedPosts.has(post.id) ? "fill-[#F54748] text-[#F54748]" : "group-hover:text-[#F54748]"}`} />
                                            <span className="text-sm font-medium">{post.likes + (likedPosts.has(post.id) ? 1 : 0)}</span>
                                        </button>
                                        <button className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors">
                                            <MessageCircle className="w-6 h-6" />
                                            <span className="text-sm font-medium">{post.comments.length}</span>
                                        </button>
                                        <button className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-colors">
                                            <Share2 className="w-6 h-6" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Sidebar */}
                    <div className="hidden lg:block space-y-8">

                        {/* About Community */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-4 text-lg">About</h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                {community.description}
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                                        <Award className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-500">Global Rank</div>
                                        <div className="font-bold text-sm">Top 5% Community</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Trending Recipes */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Flame className="w-4 h-4 text-[#F54748]" /> Trending Recipes
                            </h3>
                            <div className="space-y-4">
                                {community.trendingRecipes.map(recipe => (
                                    <div key={recipe.id} className="flex items-center gap-3 group cursor-pointer">
                                        <div className="w-12 h-12 rounded-lg bg-gray-100 relative overflow-hidden">
                                            <Image src={recipe.image} alt={recipe.title} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-bold text-sm text-gray-800 group-hover:text-[#F54748] transition-colors">{recipe.title}</div>
                                            <div className="text-xs text-gray-500">2.4k cooks this week</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Top Chefs */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <ChefHat className="w-4 h-4 text-gray-700" /> Top Chefs
                            </h3>
                            <div className="space-y-4">
                                {community.topChefs.map((chef, i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gray-100 relative overflow-hidden border border-gray-200">
                                                <Image src={chef.avatar} alt={chef.name} fill className="object-cover" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm text-gray-800">{chef.name}</div>
                                                <div className="text-xs text-gray-500">{chef.likes} likes</div>
                                            </div>
                                        </div>
                                        <div className="text-xs font-bold text-gray-400">#{i + 1}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
