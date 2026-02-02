"use client";

import Image from "next/image";
import { Clock, Users, Flame, Plus } from "lucide-react";
import { Recipe } from "@/data/recipes";

interface RecipeCardProps {
    recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
    return (
        <article className="group h-full bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col cursor-pointer">
            {/* Image Container */}
            <div className="relative h-48 sm:h-52 overflow-hidden">
                <Image
                    src={recipe.image}
                    alt={recipe.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Diet Badge */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5">
                    <div
                        className={`w-2.5 h-2.5 rounded-full ${recipe.diet === "Non-Veg"
                                ? "bg-red-500"
                                : recipe.diet === "Veg"
                                    ? "bg-green-500"
                                    : "bg-green-400"
                            }`}
                    />
                    <span className="text-xs font-bold text-gray-700">{recipe.diet}</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-[#2E2E2E] line-clamp-2 leading-tight">
                        {recipe.title}
                    </h3>
                    {/* Category Tag */}
                    <span className="text-[10px] font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded-md uppercase tracking-wide">
                        {recipe.category}
                    </span>
                </div>

                {/* Meta Row */}
                <div className="flex items-center gap-4 mt-2 mb-6 text-gray-500 text-xs sm:text-sm font-medium">
                    <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{recipe.time}m</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5" />
                        <span>{recipe.calories}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" />
                        <span>{recipe.servings}</span>
                    </div>
                </div>

                {/* CTA Button */}
                <div className="mt-auto pt-4 border-t border-gray-100">
                    <button className="w-full py-2.5 rounded-full border-2 border-[#F54748] text-[#F54748] font-semibold text-sm hover:bg-[#F54748] hover:text-white transition-colors flex items-center justify-center gap-2 group/btn">
                        <Plus className="w-4 h-4" />
                        <span>Add to Plan</span>
                    </button>
                </div>
            </div>
        </article>
    );
}
