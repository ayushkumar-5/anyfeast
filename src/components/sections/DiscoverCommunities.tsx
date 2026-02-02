"use client";

import { motion } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { communities } from "@/data/communities";

export default function DiscoverCommunities() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    return (
        <section className="py-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
                            Discover communities
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl">
                            Chat, learn, and connect with other home cooks by joining some of our global food communities.
                        </p>
                    </div>
                    {/* Placeholder for "See All" if we had a dedicated index page */}
                    <Link href="/community" className="hidden sm:inline-flex items-center gap-2 font-bold text-gray-900 hover:text-[#F54748] transition-colors">
                        See All <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {/* Carousel */}
                <div
                    ref={scrollContainerRef}
                    className="flex overflow-x-auto gap-6 sm:gap-8 pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide snap-x snap-mandatory"
                    style={{
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                    }}
                >
                    {communities.map((community, index) => (
                        <Link
                            key={community.id}
                            href={`/community/${community.id}`}
                            className="group relative flex-shrink-0 w-72 sm:w-80 snap-start block"
                        >
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                {/* Card Image */}
                                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-md mb-4 group-hover:shadow-xl transition-all duration-300">
                                    <Image
                                        src={community.image}
                                        alt={community.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />

                                    {/* Overlay Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                                    {/* Plus Icon - Visual cue for "Join" or "Add" */}
                                    <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-gray-900 group-hover:bg-[#F54748] group-hover:text-white transition-colors duration-300 shadow-lg">
                                        <Plus className="w-5 h-5" />
                                    </div>

                                    {/* Members Stack */}
                                    <div className="absolute bottom-4 left-4 flex -space-x-3">
                                        {community.members.slice(0, 3).map((member, i) => (
                                            <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                                                <Image
                                                    src={member}
                                                    alt="Member"
                                                    width={40}
                                                    height={40}
                                                    className="object-cover w-full h-full"
                                                />
                                            </div>
                                        ))}
                                        {community.memberCount > 1000 && (
                                            <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-900 text-white text-xs font-bold flex items-center justify-center">
                                                +{Math.floor(community.memberCount / 1000)}k
                                            </div>
                                        )}
                                    </div>

                                    {/* Hover overlay hint */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <span className="bg-white/90 backdrop-blur text-gray-900 px-4 py-2 rounded-full font-bold text-sm shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
                                            View Group
                                        </span>
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="font-bold text-xl text-gray-900 group-hover:text-[#F54748] transition-colors">
                                    {community.title}
                                </h3>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
