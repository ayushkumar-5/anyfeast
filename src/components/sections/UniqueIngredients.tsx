"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const cuisines = [
    { name: "Indian", imageUrl: "/ingredients/indian.png" },
    { name: "Italian", imageUrl: "/ingredients/italian.png" },
    { name: "Mexican", imageUrl: "/ingredients/mexican.png" },
    { name: "Korean", imageUrl: "/ingredients/Korean.png" },
    { name: "Thai", imageUrl: "/ingredients/thai.png" },
    { name: "Greek", imageUrl: "/ingredients/greek.png" },
    { name: "French", imageUrl: "/ingredients/french.png" },
    { name: "Spanish", imageUrl: "/ingredients/Spanish.png" },
    { name: "Vietnamese", imageUrl: "/ingredients/Vietnamese.png" },
    { name: "Lebanese", imageUrl: "/ingredients/Lebanese.png" },
    { name: "Moroccan", imageUrl: "/ingredients/Moroccan.png" },
    { name: "Sichuan", imageUrl: "/ingredients/Sichuan.png" },
];

export default function UniqueIngredients() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const handleScrollRight = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: 400,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <header className="text-center mb-12">
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
                        Unique Ingredients by Cuisine
                    </h2>
                </header>

                {/* Scrollable Cards Container */}
                <div className="relative">
                    {/* Scroll Container */}
                    <div
                        ref={scrollRef}
                        className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
                        style={{
                            scrollbarWidth: 'none', /* Firefox */
                            msOverflowStyle: 'none', /* IE and Edge */
                        }}
                    >
                        {cuisines.map((cuisine) => (
                            <Link
                                key={cuisine.name}
                                href={`/ingredients/${cuisine.name.toLowerCase()}`}
                                className="block flex-shrink-0"
                            >
                                <article
                                    className="w-64 rounded-xl overflow-hidden shadow-md hover:scale-105 transition-transform duration-300 cursor-pointer h-full border border-gray-100 bg-white"
                                >
                                    <div className="relative h-48 bg-gradient-to-br from-orange-50 via-gray-50 to-orange-100">
                                        <Image
                                            src={cuisine.imageUrl}
                                            alt={cuisine.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="bg-white py-4 px-4 border-t border-gray-100">
                                        <h3 className="text-center font-bold text-gray-900 uppercase tracking-wide text-sm">
                                            {cuisine.name}
                                        </h3>
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>

                    {/* Scroll Right Button - OUTSIDE the scrolling div */}
                    <button
                        type="button"
                        onClick={handleScrollRight}
                        aria-label="Scroll right to view more cuisines"
                        className="absolute right-4 top-1/2 -translate-y-1/2 z-50 w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 hover:scale-110 active:scale-95 transition-all shadow-lg cursor-pointer"
                        style={{ pointerEvents: 'auto' }}
                    >
                        <ChevronRight className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </section>
    );
}
