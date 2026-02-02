"use client";

import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "@/data/blogs";
import { Clock } from "lucide-react";

interface BlogCardProps {
    post: BlogPost;
    featured?: boolean;
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
    if (featured) {
        return (
            <Link href={`/blog/${post.slug}`} className="group block h-full">
                <div className="relative h-full min-h-[400px] w-full rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="100vw"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                    <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full text-white">
                        <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-bold uppercase tracking-wider rounded-full mb-4">
                            {post.category}
                        </span>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4 leading-tight group-hover:text-red-400 transition-colors">
                            {post.title}
                        </h2>
                        <p className="text-gray-300 text-lg mb-4 line-clamp-2 md:w-3/4">
                            {post.excerpt}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-400 font-medium">
                            <span>{post.date}</span>
                            <span className="w-1 h-1 rounded-full bg-gray-500" />
                            <div className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4" />
                                <span>{post.readTime}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        );
    }

    return (
        <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full">
            <div className="bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full border border-gray-100">
                <div className="relative aspect-video overflow-hidden">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 left-4">
                        <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-md text-red-500 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
                            {post.category}
                        </span>
                    </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-red-500 transition-colors">
                        {post.title}
                    </h3>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-3">
                        {post.excerpt}
                    </p>

                    <div className="mt-auto flex items-center justify-between text-xs text-gray-400 font-medium">
                        <span>{post.date}</span>
                        <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{post.readTime}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
