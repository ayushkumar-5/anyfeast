"use client";

import { useRef } from "react";
import { ChevronRight } from "lucide-react";
import OfferCard from "@/components/OfferCard";

const offers = [
  {
    imageUrl: "/homepage/special_tikka.svg",
    title: "Chicken Tikka",
    price: "₹15",
    rating: 4.8,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    href: "/recipe/chicken-tikka",
    avatarUrls: [
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    ],
  },
  {
    imageUrl: "/homepage/special_chowmein.svg",
    title: "Desi Chowmein",
    price: "₹8",
    rating: 4.2,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    href: "/recipe/desi-chowmein",
    avatarUrls: [
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    ],
  },
  {
    imageUrl: "/homepage/special_chargha.svg",
    title: "Chicken Chargha",
    price: "₹28",
    rating: 5.0,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    href: "/recipe/chicken-chargha",
    avatarUrls: [
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    ],
  },
  {
    imageUrl: "/homepage/special_kebab.svg",
    title: "Kebab",
    price: "₹10",
    rating: 4.5,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    href: "/recipe/kebab",
    avatarUrls: [
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    ],
  },
];

export default function SpecialOffers() {
  // Duplicate the offers array 5 times for scrolling carousel
  const duplicatedOffers = Array.from({ length: 5 }, () => offers).flat();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 300,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      {/* Decorative dotted pattern top-left */}
      <div
        className="absolute top-8 left-4 w-24 h-24 rounded-full border-2 border-dashed border-red-primary/20 pointer-events-none"
        aria-hidden
      />

      <div className="max-w-7xl mx-auto">
        {/* Section title */}
        <header className="text-center mb-10 sm:mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Today <span className="text-red-primary">Special</span> Offers
          </h2>
          <p className="mt-3 text-gray-nav text-sm sm:text-base max-w-2xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text.
          </p>
        </header>

        {/* Horizontal scrolling carousel */}
        <div className="relative">
          {/* Scrollable container with hidden scrollbar */}
          <div
            ref={scrollContainerRef}
            className="flex flex-nowrap gap-8 overflow-x-auto pb-8 pt-2 px-2 scrollbar-hide"
            style={{
              scrollbarWidth: 'none', /* Firefox */
              msOverflowStyle: 'none', /* IE and Edge */
            }}
          >
            {duplicatedOffers.map((offer, index) => (
              <div key={`${offer.title}-${index}`} className="flex-shrink-0">
                <OfferCard {...offer} />
              </div>
            ))}
          </div>

          {/* Navigation button - positioned on the right */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 z-50 pointer-events-auto">
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll to view more offers"
              className="w-12 h-12 rounded-full bg-red-primary text-white flex items-center justify-center hover:opacity-90 hover:scale-110 active:scale-95 transition-all shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* How to work link */}

      </div>

      {/* Decorative leaf - bottom right (simplified) */}
      <div
        className="absolute bottom-8 right-4 w-16 h-16 text-green-600/30 pointer-events-none"
        aria-hidden
      >
        <svg viewBox="0 0 64 64" fill="currentColor">
          <path d="M32 8c-4 12-12 20-20 24 8 4 16 12 20 24 4-12 12-20 20-24-8-4-16-12-20-24z" />
        </svg>
      </div>
    </section>
  );
}
