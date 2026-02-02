"use client";

import Image from "next/image";
import howItWorksPathImage from "@/app/path/How To Work-2.png";
import chooseImage from "@/app/path/choose.png";
import cookImage from "@/app/path/cook.png";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16 sm:mb-20">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            How It Works
          </h2>
        </header>

        {/* Container for the complete How It Works section */}
        <div className="relative w-full max-w-6xl mx-auto">
          {/* Base Figma image with path and text */}
          <div className="relative w-full">
            <Image
              src={howItWorksPathImage}
              alt=""
              className="w-full h-auto"
              priority
            />
          </div>

          {/* CHOOSE image - positioned absolutely on the left */}
          <div className="absolute left-0 top-[15%] w-[15%] hidden md:block">
            <Image
              src={chooseImage}
              alt="Choose your recipes on laptop"
              className="w-full h-auto object-contain"
            />
          </div>

          {/* COOK image - positioned absolutely on the right */}
          <div className="absolute right-0 top-[15%] w-[15%] hidden md:block">
            <Image
              src={cookImage}
              alt="Cook your meal"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

        {/* Mobile version - stack vertically */}
        <div className="md:hidden space-y-8">
          <div className="flex flex-col items-center text-center">
            <Image
              src={chooseImage}
              alt="Choose your recipes"
              width={200}
              height={150}
              className="mb-4"
            />
            <h3 className="font-bold text-lg mb-2">CHOOSE •</h3>
            <p className="text-sm text-gray-600 max-w-xs">
              Pick your favorite recipes from our weekly menu. Whether you want low-carb, high-protein, or comfort food, we have it all.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <h3 className="font-bold text-lg mb-2">• KIT RECEIVED •</h3>
            <p className="text-sm text-gray-600 max-w-xs mb-4">
              We deliver fresh, pre-measured ingredients and recipe cards right to your doorstep. No grocery lines, no food waste.
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <Image
              src={cookImage}
              alt="Cook your meal"
              width={200}
              height={150}
              className="mb-4"
            />
            <h3 className="font-bold text-lg mb-2">• COOK</h3>
            <p className="text-sm text-gray-600 max-w-xs">
              Skip the prep work. Just follow our simple guide to turn those fresh ingredients into a 5-star meal in minutes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
