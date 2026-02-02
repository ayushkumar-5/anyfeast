"use client";

import Image from "next/image";
import { Smartphone, Star } from "lucide-react";
import { motion } from "framer-motion";

const floatVariants = {
    float: {
        y: [0, -10, 0],
        transition: { duration: 3, repeat: Infinity, ease: "easeInOut" as const },
    },
};

export default function DownloadApp() {
    return (
        <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Content */}
                    <div className="relative z-10">
                        <p className="text-red-primary font-semibold text-sm uppercase tracking-wider mb-3">
                            Download Our App
                        </p>
                        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                            Get The AnyFeast App Today!
                        </h2>
                        <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
                            Experience the convenience of ordering delicious meals right from your phone.
                            Browse menus, track orders, and discover new cuisines with our mobile app.
                        </p>

                        {/* Features */}
                        <ul className="space-y-3 mb-8">
                            <li className="flex items-center gap-3 text-foreground">
                                <div className="w-5 h-5 rounded-full bg-red-primary flex items-center justify-center flex-shrink-0">
                                    <Star className="w-3 h-3 text-white fill-white" />
                                </div>
                                <span className="text-sm sm:text-base">Exclusive app-only deals and discounts</span>
                            </li>
                            <li className="flex items-center gap-3 text-foreground">
                                <div className="w-5 h-5 rounded-full bg-red-primary flex items-center justify-center flex-shrink-0">
                                    <Star className="w-3 h-3 text-white fill-white" />
                                </div>
                                <span className="text-sm sm:text-base">Real-time order tracking</span>
                            </li>
                            <li className="flex items-center gap-3 text-foreground">
                                <div className="w-5 h-5 rounded-full bg-red-primary flex items-center justify-center flex-shrink-0">
                                    <Star className="w-3 h-3 text-white fill-white" />
                                </div>
                                <span className="text-sm sm:text-base">Personalized meal recommendations</span>
                            </li>
                        </ul>

                        {/* Download Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            {/* Google Play */}
                            <a
                                href="#play-store"
                                className="inline-flex items-center gap-3 px-6 py-3 bg-foreground text-white rounded-xl hover:bg-foreground/90 transition-colors shadow-md"
                            >
                                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                                </svg>
                                <div className="text-left">
                                    <div className="text-xs opacity-80">GET IT ON</div>
                                    <div className="font-bold text-base">Google Play</div>
                                </div>
                            </a>

                            {/* App Store */}
                            <a
                                href="#app-store"
                                className="inline-flex items-center gap-3 px-6 py-3 bg-foreground text-white rounded-xl hover:bg-foreground/90 transition-colors shadow-md"
                            >
                                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
                                </svg>
                                <div className="text-left">
                                    <div className="text-xs opacity-80">Download on the</div>
                                    <div className="font-bold text-base">App Store</div>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* Right: Phone Mockup */}
                    <div className="relative flex justify-center lg:justify-end">
                        {/* Decorative circle background */}
                        <motion.div
                            variants={floatVariants}
                            animate="float"
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-br from-red-primary/20 to-yellow-primary/20 blur-3xl"
                            aria-hidden
                        />

                        {/* Phone mockup */}
                        <div className="relative z-10">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <Smartphone className="w-64 h-auto sm:w-80 text-foreground/10" strokeWidth={1} />

                                {/* Overlay app preview */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-[85%] h-[92%] rounded-[2.5rem] bg-gradient-to-br from-white to-gray-100 shadow-2xl overflow-hidden border-8 border-foreground/20">
                                        {/* Simple app preview */}
                                        <div className="w-full h-full bg-white p-4 flex flex-col gap-3">
                                            <div className="h-12 bg-red-primary/10 rounded-xl"></div>
                                            <div className="flex-1 bg-gray-100 rounded-xl"></div>
                                            <div className="h-16 bg-yellow-primary/10 rounded-xl"></div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Decorative floating elements */}
                        <motion.div
                            variants={floatVariants}
                            animate="float"
                            className="absolute top-12 right-12 w-12 h-12 rounded-full bg-red-primary/30 blur-md"
                            aria-hidden
                        />
                        <motion.div
                            variants={floatVariants}
                            animate="float"
                            className="absolute bottom-12 left-12 w-8 h-8 rounded-full bg-yellow-primary/30 blur-md"
                            aria-hidden
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
