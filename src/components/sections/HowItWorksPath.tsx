"use client";

import Image from "next/image";
import pathImage from "@/app/path/How To Work-2.png";

/**
 * Uses the actual path image from Figma instead of SVG
 */
export default function HowItWorksPath() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none flex items-center justify-center">
      <Image
        src={pathImage}
        alt=""
        fill
        className="object-contain"
        aria-hidden
      />
    </div>
  );
}
