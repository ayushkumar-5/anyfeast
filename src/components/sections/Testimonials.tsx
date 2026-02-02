"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    designation: "Food Enthusiast",
    image: "/customer/customer1.png",
    quote: "AnyFeast is the best. Besides the many and delicious meals, the service is also very good, especially in the very fast delivery. I highly recommend AnyFeast to you.",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    designation: "Food Enthusiast",
    image: "/customer/customer2.png",
    quote: "The variety of cuisines and the freshness of ingredients is incredible. Every meal feels like a culinary journey. AnyFeast has transformed the way I eat!",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    designation: "Food Enthusiast",
    image: "/customer/customer3.png",
    quote: "Outstanding quality and flavors! The recipes are easy to follow and the portions are perfect. I've tried so many new dishes thanks to AnyFeast.",
    rating: 4.5,
  },
  {
    id: 4,
    name: "David Thompson",
    designation: "Food Enthusiast",
    image: "/customer/customer1.png",
    quote: "From ordering to delivery, everything is seamless. The meal kits are well-packaged and the ingredients are always fresh. Absolutely love it!",
    rating: 5,
  },
  {
    id: 5,
    name: "Jessica Park",
    designation: "Food Enthusiast",
    image: "/customer/customer2.png",
    quote: "AnyFeast has made cooking fun again! The meals are delicious and I love trying different cuisines every week. Highly recommended for food lovers!",
    rating: 4.5,
  },
];

const floatVariants = {
  float: {
    y: [0, -8, 0],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" as const },
  },
  floatAlt: {
    y: [0, 8, 0],
    transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" as const },
  },
};

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const getRelativeIndex = (offset: number) => {
    return (activeIndex + offset + testimonials.length) % testimonials.length;
  };

  const handleNext = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const handlePrev = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  // Autoplay
  useEffect(() => {
    const interval = setInterval(handleNext, 5000);
    return () => clearInterval(interval);
  }, [handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Animated Image Stack + blob + Our Reviewers card */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Blob background */}
            <div
              className="relative w-[320px] sm:w-[380px] lg:w-[420px] aspect-[4/5] rounded-[60%_40%_50%_50%_/60%_50%_40%_50%] flex items-center justify-center"
              style={{
                backgroundColor: "#F54748",
                backgroundImage: `radial-gradient(circle at 20% 30%, rgba(255,255,255,0.08) 0%, transparent 50%),
                  radial-gradient(circle at 80% 70%, rgba(255,255,255,0.06) 0%, transparent 40%)`,
                perspective: "1000px",
              }}
            >
              {/* Animated Image Stack Container */}
              <div
                className="absolute inset-4 sm:inset-6 rounded-3xl"
                style={{
                  transformStyle: "preserve-3d",
                  perspective: "1000px"
                }}
              >
                <AnimatePresence mode="wait">
                  {/* Previous image (behind left) */}
                  <motion.div
                    key={`prev-${getRelativeIndex(-1)}`}
                    initial={{ opacity: 0, scale: 0.7, x: -50 }}
                    animate={{ opacity: 0.3, scale: 0.8, x: -30 }}
                    exit={{ opacity: 0, scale: 0.6, x: -60 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 rounded-3xl overflow-hidden"
                    style={{
                      transform: "translateZ(-80px) rotateY(-15deg)",
                      transformStyle: "preserve-3d",
                      filter: "brightness(0.7)",
                    }}
                  >
                    <Image
                      src={testimonials[getRelativeIndex(-1)].image}
                      alt={testimonials[getRelativeIndex(-1)].name}
                      fill
                      quality={70}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </motion.div>

                  {/* Active image (center, front) */}
                  <motion.div
                    key={`active-${activeIndex}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl"
                    style={{
                      transform: "translateZ(0px)",
                      transformStyle: "preserve-3d",
                      zIndex: 10,
                    }}
                  >
                    <Image
                      src={activeTestimonial.image}
                      alt={activeTestimonial.name}
                      fill
                      quality={70}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </motion.div>

                  {/* Next image (behind right) */}
                  <motion.div
                    key={`next-${getRelativeIndex(1)}`}
                    initial={{ opacity: 0, scale: 0.7, x: 50 }}
                    animate={{ opacity: 0.3, scale: 0.8, x: 30 }}
                    exit={{ opacity: 0, scale: 0.6, x: 60 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 rounded-3xl overflow-hidden"
                    style={{
                      transform: "translateZ(-80px) rotateY(15deg)",
                      transformStyle: "preserve-3d",
                      filter: "brightness(0.7)",
                    }}
                  >
                    <Image
                      src={testimonials[getRelativeIndex(1)].image}
                      alt={testimonials[getRelativeIndex(1)].name}
                      fill
                      quality={70}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Floating elements */}
              <motion.div
                variants={floatVariants}
                animate="float"
                className="absolute top-8 left-4 w-10 h-10 opacity-80 z-20"
                aria-hidden
              >
                <div className="w-full h-full rounded-full bg-red-800/40" />
              </motion.div>
              <motion.div
                variants={floatVariants}
                animate="floatAlt"
                className="absolute top-12 right-8 w-8 h-8 opacity-80 z-20"
                aria-hidden
              >
                <div className="w-full h-full rounded-full bg-green-700/40" />
              </motion.div>
              <motion.div
                variants={floatVariants}
                animate="float"
                className="absolute bottom-20 left-6 w-6 h-6 rounded-full bg-white/30 z-20"
                aria-hidden
              />
              <motion.div
                variants={floatVariants}
                animate="floatAlt"
                className="absolute bottom-24 right-10 w-4 h-4 rounded-full bg-yellow-primary/80 z-20"
                aria-hidden
              />
            </div>

            {/* Our Reviewers card - pill shaped, overlapping blob */}
            <div className="absolute bottom-8 left-4 lg:left-8 right-4 lg:right-auto lg:max-w-[240px] bg-white rounded-full shadow-lg border border-gray-border px-5 py-4 flex items-center gap-4 z-30">
              <h3 className="font-bold text-foreground text-sm shrink-0">Our Reviewers</h3>
              <div className="flex -space-x-2">
                {testimonials.slice(0, 3).map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-gray-200"
                  >
                    <Image
                      src={testimonial.image}
                      alt=""
                      width={32}
                      height={32}
                      className="object-cover w-full h-full"
                    />
                  </div>
                ))}
              </div>
              <span className="shrink-0 w-12 h-8 rounded-full bg-red-primary text-white text-xs font-bold flex items-center justify-center">
                12k+
              </span>
            </div>
          </div>

          {/* Right: Testimonial content with text blur animation */}
          <div className="relative z-10">
            <p className="text-red-primary font-semibold text-sm uppercase tracking-wider mb-2">
              What They Say
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6">
              What Our Customers Say About Us
            </h2>

            {/* Animated testimonial quote */}
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeIndex}
                initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                exit={{ opacity: 0, filter: "blur(10px)", y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-foreground text-base sm:text-lg leading-relaxed mb-6"
              >
                &ldquo;{activeTestimonial.quote}&rdquo;
              </motion.blockquote>
            </AnimatePresence>

            {/* Customer info and rating */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`info-${activeIndex}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 shrink-0">
                    <Image
                      src={activeTestimonial.image}
                      alt={activeTestimonial.name}
                      width={48}
                      height={48}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{activeTestimonial.name}</p>
                    <p className="text-gray-nav text-sm">{activeTestimonial.designation}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex text-yellow-primary">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 fill-current ${i <= Math.floor(activeTestimonial.rating) ? "opacity-100" : "opacity-50"
                          }`}
                      />
                    ))}
                  </div>
                  <span className="text-foreground font-semibold text-sm">{activeTestimonial.rating}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            <div className="flex items-center gap-4 mt-8">
              <button
                onClick={handlePrev}
                disabled={isAnimating}
                className="w-10 h-10 rounded-full bg-foreground text-white flex items-center justify-center hover:bg-red-primary transition-colors disabled:opacity-50"
                aria-label="Previous testimonial"
              >
                <FaArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                disabled={isAnimating}
                className="w-10 h-10 rounded-full bg-red-primary text-white flex items-center justify-center hover:bg-foreground transition-colors disabled:opacity-50"
                aria-label="Next testimonial"
              >
                <FaArrowRight className="w-4 h-4" />
              </button>
            </div>

            <motion.div
              variants={floatVariants}
              animate="float"
              className="absolute -top-2 right-8 w-3 h-3 rounded-full bg-yellow-primary/80"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  );
}
