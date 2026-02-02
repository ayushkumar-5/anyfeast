"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-r from-white to-red-primary/5">
      {/* Background elements (dashed lines, shapes) can be added here */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="flex flex-col gap-6 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-2 bg-red-primary/10 text-red-primary px-4 py-1.5 rounded-full w-fit">
            <span className="text-lg">❤️</span>
            <span className="text-sm font-semibold">People Trust us</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight text-gray-900">
            Still <span className="text-red-primary">Adjusting</span> to
            <br />
            <span className="text-red-primary">Limited </span>
            <span className="relative">
              Choice
              {/* Underline SVG */}
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-red-primary" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
              </svg>
            </span>{" "}
            <span className="text-yellow-primary">Kit.</span>
          </h1>

          <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
            Personalized AI meal plans made around your goals, taste, and schedule.
          </p>

          {/* Search/Input */}


          <div className="flex items-center gap-6 mt-4">
            <button className="px-8 py-3.5 bg-red-primary text-white font-semibold rounded-full shadow-red-primary/30 hover:opacity-90 transition-opacity">Download App</button>
            <Link
              href="/generate-meal-plan"
              className="px-6 py-3.5 bg-white text-gray-800 font-bold border border-gray-200 rounded-full hover:border-[#F54748] hover:text-[#F54748] transition-all shadow-sm flex items-center gap-2"
            >
              Generate My Meal Plan
            </Link>
          </div>
        </div>

        {/* Right Content - Visuals */}
        <div className="relative min-h-[600px] flex items-center justify-center">

          {/* Main Circle - Red Background */}
          <div className="absolute w-[400px] h-[400px] md:w-[500px] md:h-[500px] bg-red-primary rounded-full flex items-center justify-center">

            {/* Dashed ring - made larger to encompass plates if needed, or kept consistent */}
            {/* The second image shows a dashed line connecting the outer items. Let's make a larger ring behind. */}
            <div className="absolute w-[600px] h-[600px] md:w-[750px] md:h-[750px] border border-red-primary/30 border-dashed rounded-full pointer-events-none" />

            {/* Chef Image - Prominent and Overlapping */}
            <div className="relative w-[350px] h-[350px] md:w-[450px] md:h-[550px] -mt-10 z-10">
              <Image
                src="/homepage/anyfeast_man.png"
                alt="Chef"
                fill
                className="object-contain md:object-cover scale-110"
                priority
              />
            </div>

            {/* AnyFeast Text/Logo on Chef? - It's likely part of the image or overlaid. We'll stick to the image. */}
          </div>

          {/* Floating Plates/Elements - Adjusted z-index to fly around/over */}

          {/* Top Right - Salad/Bowl */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0 }}
            className="absolute top-10 right-10 md:top-0 md:right-10 bg-white p-2 rounded-full shadow-2xl z-20"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden relative">
              <Image src="/homepage/salad.svg" alt="Salad dish" fill className="object-cover" />
            </div>
          </motion.div>

          {/* Bottom Right - Grilled Chicken */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 right-0 md:bottom-20 md:right-0 bg-white p-2 rounded-full shadow-2xl z-20"
          >
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden relative">
              <Image src="/homepage/grilled.svg" alt="Grilled chicken dish" fill className="object-cover" />
            </div>
          </motion.div>

          {/* Bottom Left - Salmon/Steak (Repositioned closer to center bottom to match arc) */}
          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-0 left-10 md:-bottom-10 md:left-40 bg-white p-2 rounded-full shadow-2xl z-20"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden relative">
              <Image src="/homepage/salmon.svg" alt="Salmon dish" fill className="object-cover" />
            </div>
          </motion.div>

          {/* Top Left - Review Card (Italian Pizza) */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-20 left-0 md:top-32 md:-left-10 bg-white p-3 md:p-4 rounded-2xl shadow-xl flex items-center gap-3 max-w-[200px] z-20"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 relative rounded-lg overflow-hidden shrink-0">
              <Image src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80" alt="Pizza" fill className="object-cover" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">Italian Pizza</p>
              <div className="flex text-yellow-400 text-[10px]">★★★★★</div>
              <p className="text-xs font-semibold text-gray-500">₹170</p>
            </div>
          </motion.div>

          {/* Optional: Our Ratings Card (Top Right floating) */}
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 3 }}
            className="absolute top-32 right-0 md:top-40 md:-right-10 bg-white px-4 py-2 rounded-full shadow-xl flex items-center gap-2 z-20 hidden md:flex"
          >
            <div className="text-yellow-500 font-bold text-xl">😊</div>
            <div>
              <p className="text-[10px] text-gray-500 font-bold border-b border-gray-100">OUR RATINGS</p>
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold">★ 4.9</span>
                <span className="text-[8px] text-gray-400">(1989 Reviews)</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
