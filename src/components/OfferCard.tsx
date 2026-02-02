"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

export interface OfferCardProps {
  imageUrl: string;
  title: string;
  price: string;
  rating: number;
  description: string;
  avatarUrls?: string[];
  showImage?: boolean;
  href?: string;
}

export default function OfferCard({
  imageUrl,
  title,
  price,
  rating,
  description,
  avatarUrls = [],
  showImage = true,
  href = "/menu/offers",
}: OfferCardProps) {
  return (
    <article
      className="relative flex flex-col items-center min-w-[260px] max-w-[280px] flex-shrink-0 isolate"
    >
      {/* Image section - relative container for image and price tag */}
      <div className="relative mb-4">
        {showImage ? (
          // Show actual food image in dark circle for last 2 cards
          <div className="relative w-36 h-36 rounded-full overflow-hidden shadow-lg">
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          // Show empty white circle for first 2 cards
          <div className="relative w-36 h-36 rounded-full bg-white shadow-lg border border-gray-100" />
        )}

        {/* Price badge - positioned absolutely at bottom-right edge with white ring */}
        <div
          className="absolute -bottom-2 -right-2 w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-md ring-4 ring-white pointer-events-none"
          style={{ backgroundColor: "#FDC55E" }}
        >
          {price}
        </div>
      </div>

      {/* Ratings + avatars */}
      <div className="flex items-center justify-center gap-3 mb-2">
        {avatarUrls.length > 0 && (
          <div className="flex -space-x-2">
            {avatarUrls.slice(0, 3).map((url, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full border-2 border-white overflow-hidden bg-gray-200"
              >
                <Image src={url} alt="" width={28} height={28} className="object-cover w-full h-full" />
              </div>
            ))}
          </div>
        )}
        <div className="flex items-center gap-1 text-yellow-primary">
          <Star className="w-4 h-4 fill-current" />
          <span className="text-sm text-foreground font-medium">({rating})</span>
        </div>
      </div>

      {/* Title */}
      <h3 className="mb-2 font-bold text-red-primary text-base text-center">{title}</h3>

      {/* Description */}
      <p className="px-6 mb-4 text-xs text-gray-500 line-clamp-2 text-center leading-relaxed">{description}</p>

      {/* Order Now Button */}
      <Link
        href={href}
        className="w-full max-w-[200px] text-center py-3 rounded-full bg-red-primary text-white font-semibold text-sm hover:opacity-90 hover:scale-105 active:scale-95 transition-all shadow-sm cursor-pointer touch-manipulation block"
        style={{ pointerEvents: 'auto' }}
      >
        Order Now
      </Link>
    </article>
  );
}
