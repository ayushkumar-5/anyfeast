"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import ShopTheStory from "@/components/ShopTheStory";
import { blogs } from "@/data/blogs";
import { Clock, ArrowLeft } from "lucide-react";

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const post = blogs.find((b) => b.slug === slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white flex flex-col">
            <Navbar />

            <article className="pt-24 pb-16">
                {/* Header */}
                <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-red-500 font-medium text-sm mb-6 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Stories
                    </Link>

                    <div className="flex items-center justify-center gap-2 mb-4">
                        <span className="px-3 py-1 bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider rounded-full">
                            {post.category}
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                        {post.title}
                    </h1>

                    <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
                        <span className="font-semibold text-gray-900">{post.author}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300" />
                        <span>{post.date}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300" />
                        <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{post.readTime}</span>
                        </div>
                    </div>
                </header>

                {/* Feature Image */}
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                    <div className="relative aspect-video rounded-3xl overflow-hidden shadow-lg">
                        <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                </div>

                {/* Content & Sidebar Layout */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-8">
                        <div
                            className="prose prose-lg prose-red max-w-none text-gray-700 font-serif leading-relaxed
                    prose-headings:font-sans prose-headings:font-bold prose-headings:text-gray-900
                    prose-a:text-red-500 prose-img:rounded-2xl"
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />
                    </div>

                    {/* Sticky Sidebar */}
                    <aside className="lg:col-span-4 pl-0 lg:pl-8">
                        <ShopTheStory relatedProductSlug={post.relatedProductSlug} />
                    </aside>
                </div>
            </article>

            <Footer />
        </main>
    );
}
