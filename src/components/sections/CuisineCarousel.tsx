"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Link from "next/link";

const cuisines = [
    {
        name: "Indian",
        image: "/cuisines/indian.jpg",
        color: "bg-orange-50",
    },
    {
        name: "Italian",
        image: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=500&q=80",
        color: "bg-red-50",
    },
    {
        name: "Chinese",
        image: "/cuisines/chinese.jpg",
        color: "bg-red-50",
    },
    {
        name: "Korean",
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&q=80",
        color: "bg-orange-50",
    },
    {
        name: "Thai",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=500&q=80",
        color: "bg-green-50",
    },
    {
        name: "Japanese",
        image: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=500&q=80",
        color: "bg-red-50",
    },
    {
        name: "Mexican",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&q=80",
        color: "bg-yellow-50",
    },
    {
        name: "Turkish",
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&q=80",
        color: "bg-orange-50",
    },
    {
        name: "French",
        image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500&q=80",
        color: "bg-blue-50",
    },
    {
        name: "Greek",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&q=80",
        color: "bg-blue-50",
    },
    {
        name: "Vietnamese",
        image: "/cuisines/vietnamese.png",
        color: "bg-green-50",
    },
    {
        name: "Spanish",
        image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=500&q=80",
        color: "bg-red-50",
    },
    {
        name: "Lebanese",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80",
        color: "bg-green-50",
    },
    {
        name: "Brazilian",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80",
        color: "bg-yellow-50",
    },
];

export default function CuisineCarousel() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
            const scrollAmount = 300;
            scrollContainerRef.current.scrollBy({
                left: direction === "right" ? scrollAmount : -scrollAmount,
                behavior: "smooth",
            });
        }
    };

    return (
        <section className="py-16 sm:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-bold font-serif text-foreground">
                            Shop by <span className="text-red-primary">Cuisine</span>
                        </h2>
                        <p className="mt-2 text-gray-500 max-w-lg">
                            Explore authentic flavors from around the world.
                        </p>
                    </div>

                    <div className="hidden sm:flex items-center gap-2">
                        <button
                            onClick={() => scroll("left")}
                            className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors"
                            aria-label="Scroll left"
                        >
                            <ChevronLeft className="w-5 h-5 text-gray-600" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="p-2 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors"
                            aria-label="Scroll right"
                        >
                            <ChevronRight className="w-5 h-5 text-gray-600" />
                        </button>
                    </div>
                </div>

                <div className="relative">
                    <div
                        ref={scrollContainerRef}
                        className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0"
                        style={{
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                        }}
                    >
                        {cuisines.map((cuisine) => (
                            <Link
                                key={cuisine.name}
                                href={`/kits/${cuisine.name.toLowerCase()}`}
                                className="group flex-shrink-0 relative w-40 sm:w-48 snap-start"
                            >
                                <div className={`aspect-square relative overflow-hidden rounded-full mb-3 border-2 border-transparent group-hover:border-red-primary/20 transition-all p-1 ${cuisine.color}`}>
                                    <div className="w-full h-full relative rounded-full overflow-hidden">
                                        <Image
                                            src={cuisine.image}
                                            alt={cuisine.name}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                                    </div>
                                </div>
                                <div className="text-center">
                                    <h3 className="font-bold text-lg text-gray-800 group-hover:text-red-primary transition-colors">
                                        {cuisine.name}
                                    </h3>
                                    <div className="flex items-center justify-center gap-1 text-sm text-gray-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                                        <span>Explore</span>
                                        <ArrowRight className="w-3 h-3" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
