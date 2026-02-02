"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { motion } from "framer-motion";
import { Heart, Lightbulb, ShieldCheck, Globe, Users, ArrowRight } from "lucide-react";

const values = [
    {
        icon: Heart,
        title: "Passion",
        description: "Cooking is more than just making meals; it's an expression of love and care for those we feed.",
        color: "text-red-500",
        bg: "bg-red-50",
    },
    {
        icon: Lightbulb,
        title: "Innovation",
        description: "Traditional recipes have stood the test of time, but we use modern tech to make them accessible.",
        color: "text-yellow-500",
        bg: "bg-yellow-50",
    },
    {
        icon: ShieldCheck,
        title: "Integrity",
        description: "We believe in doing good—sourcing ethically, reducing waste, and being transparent.",
        color: "text-blue-500",
        bg: "bg-blue-50",
    },
    {
        icon: Globe,
        title: "Diversity",
        description: "Exploring international recipes opens our minds and palates to the beauty of global cultures.",
        color: "text-green-500",
        bg: "bg-green-50",
    },
    {
        icon: Users,
        title: "Customer-Focus",
        description: "You inspire everything we do! From our recipes to our packaging, your feedback shapes AnyFeast.",
        color: "text-purple-500",
        bg: "bg-purple-50",
    },
];

const journeyHighlights = [
    {
        title: "From Management Consultant to AI Innovator",
        date: "April 15, 2025",
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=600&auto=format&fit=crop",
    },
    {
        title: "Just F**king Post It - Amelia Sordell",
        date: "March 18, 2025",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop",
    },
    {
        title: "Customer Validation at London Tech Week",
        date: "Jan 17, 2025",
        image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=600&auto=format&fit=crop",
    },
];

export default function OurStoryPage() {
    return (
        <main className="min-h-screen bg-white font-sans">
            <Navbar />

            {/* 1. Hero Section */}
            <section className="pt-20 lg:pt-24 pb-12 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        {/* Text Left */}
                        <div className="lg:w-1/2 space-y-6">
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-gray-900 leading-tight"
                            >
                                Cooking Sustainably, <br />
                                Shopping Local, <br />
                                <span className="text-[#F54748]">Staying Healthier.</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2, duration: 0.8 }}
                                className="text-lg text-gray-600 max-w-xl leading-relaxed"
                            >
                                Join us on our journey to revolutionize home cooking, one meal at a time.
                                We bring the joy of cooking back to your kitchen, without the stress.
                            </motion.p>
                        </div>

                        {/* Image Right */}
                        <div className="lg:w-1/2 relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl"
                            >
                                <Image
                                    src="/our-story/family-cooking.jpg"
                                    alt="Cooking with family"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
                            </motion.div>
                            {/* Decorative Element */}
                            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-yellow-100 rounded-full blur-3xl -z-10" />
                            <div className="absolute -top-8 -right-8 w-40 h-40 bg-red-100 rounded-full blur-3xl -z-10" />
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Founder's Note */}
            <section className="py-20 bg-orange-50/50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-40 h-40 relative rounded-full overflow-hidden border-4 border-white shadow-lg mb-8">
                            <Image
                                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
                                alt="Pankaj Kale"
                                fill
                                className="object-cover"
                            />
                        </div>

                        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">Hi, I’m Pankaj Kale.</h2>

                        <div className="prose prose-lg text-gray-600 leading-relaxed font-light italic">
                            <p>
                                "A foodie, traveller, and advocate for sustainability... AnyFeast was inspired by my journey of overcoming unhealthy eating habits. I realized that the barrier to healthy eating wasn't a lack of desire, but a lack of time and convenient access to good ingredients. I wanted to build something that solves this for everyone."
                            </p>
                        </div>

                        <div className="mt-8 font-handwriting text-3xl text-[#F54748]">
                            Pankaj
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* 3. Mission & Vision */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

                        {/* Vision Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-3xl p-10 border-2 border-[#F54748] shadow-lg flex flex-col justify-center min-h-[300px]"
                        >
                            <h3 className="text-[#F54748] text-sm font-bold uppercase tracking-wider mb-4">Our Vision</h3>
                            <p className="text-2xl md:text-3xl font-serif font-bold text-gray-900 leading-tight">
                                "We envision a world where cooking transforms lives, connects communities, and respects the planet."
                            </p>
                        </motion.div>

                        {/* Mission Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-[#F54748] rounded-3xl p-10 shadow-lg flex flex-col justify-center min-h-[300px] text-white relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16" />

                            <h3 className="text-white/80 text-sm font-bold uppercase tracking-wider mb-4 relative z-10">Our Mission</h3>
                            <p className="text-2xl md:text-3xl font-serif font-bold leading-tight mb-8 relative z-10">
                                "We empower busy professionals to enjoy healthier meals by providing convenient, sustainable, and authentic culinary experiences."
                            </p>

                            <div className="flex flex-wrap gap-2 relative z-10">
                                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium backdrop-blur-md">#HealthyEating</span>
                                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium backdrop-blur-md">#SustainableFood</span>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>

            {/* 4. Company Values */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Our Company Values</h2>
                        <p className="text-gray-600 text-lg">
                            Just like a delicious dish, any company worth its salt is made of different people and shared ingredients.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                            >
                                <div className={`w-14 h-14 rounded-2xl ${value.bg} ${value.color} flex items-center justify-center mb-6`}>
                                    <value.icon className="w-7 h-7" strokeWidth={2.5} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {value.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. Founder's Journey Highlights */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-serif font-bold text-gray-900 mb-10 border-l-4 border-[#F54748] pl-4">
                        From Our Blog: The Journey
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {journeyHighlights.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 shadow-md">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="text-sm text-gray-400 mb-2">{item.date}</div>
                                <h3 className="font-bold text-lg text-gray-900 group-hover:text-[#F54748] transition-colors line-clamp-2">
                                    {item.title}
                                </h3>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <Link href="/blog" className="inline-flex items-center gap-2 text-[#F54748] font-bold hover:underline">
                            Read Full Story on Blog <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
