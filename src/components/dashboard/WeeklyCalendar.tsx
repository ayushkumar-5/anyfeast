"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Plus, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface Meal {
    id: string;
    type: string; // Breakfast, Lunch, Dinner
    title: string;
    calories: number;
    time: string;
    image: string;
}

const mockMeals: Record<string, Meal[]> = {
    "Mon": [
        { id: "m1", type: "Breakfast", title: "Oatmeal with Berries", calories: 320, time: "10m", image: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=200&q=80" },
        { id: "m2", type: "Lunch", title: "Grilled Chicken Salad", calories: 450, time: "20m", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=80" },
        { id: "m3", type: "Dinner", title: "Salmon & Asparagus", calories: 550, time: "25m", image: "https://images.unsplash.com/photo-1580476262798-bddd9dd90d3e?w=200&q=80" }
    ],
    "Tue": [
        { id: "t1", type: "Breakfast", title: "Avocado Toast", calories: 280, time: "10m", image: "https://images.unsplash.com/photo-1588137372308-15f75323a675?w=200&q=80" },
        { id: "t2", type: "Lunch", title: "Quinoa Bowl", calories: 400, time: "15m", image: "https://images.unsplash.com/photo-1511690656952-34342d5c2895?w=200&q=80" }
    ]
};

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const weeks = ["Week 01", "Week 02", "Week 03", "Week 04"];

export default function WeeklyCalendar() {
    const [selectedWeek, setSelectedWeek] = useState("Week 01");
    const [selectedDay, setSelectedDay] = useState("Mon");

    const meals = mockMeals[selectedDay] || [];

    return (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 w-full max-w-4xl mx-auto">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <h2 className="text-2xl font-bold font-serif text-gray-900 flex items-center gap-2">
                    <Calendar className="w-6 h-6 text-red-primary" />
                    Personal meal plan
                </h2>
                <Link
                    href="/generate-meal-plan"
                    className="flex items-center gap-2 px-5 py-2 rounded-full border-2 border-red-100 text-red-primary font-bold hover:bg-red-50 transition-colors w-fit"
                >
                    <Plus className="w-5 h-5" />
                    Add Plan
                </Link>
            </div>

            {/* Week Selector */}
            <div className="flex items-center gap-6 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                {weeks.map((week) => (
                    <button
                        key={week}
                        onClick={() => setSelectedWeek(week)}
                        className={`whitespace-nowrap font-medium text-sm transition-colors relative
                  ${selectedWeek === week ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}
               `}
                    >
                        {week}
                        {selectedWeek === week && (
                            <motion.div
                                layoutId="activeWeekDot"
                                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-red-primary"
                            />
                        )}
                    </button>
                ))}
            </div>

            {/* Days Row */}
            <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4 overflow-x-auto gap-4">
                {days.map((day) => (
                    <button
                        key={day}
                        onClick={() => setSelectedDay(day)}
                        className={`
                  flex flex-col items-center gap-1 min-w-[3rem] pb-2 transition-all relative
                  ${selectedDay === day ? 'text-gray-900 scale-110' : 'text-gray-400 hover:text-gray-600'}
               `}
                    >
                        <span className={`text-sm font-bold`}>{day}</span>
                        {selectedDay === day && (
                            <motion.div
                                layoutId="activeDayBar"
                                className="absolute bottom-0 w-full h-1 bg-red-primary rounded-t-full"
                            />
                        )}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="min-h-[300px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedDay + selectedWeek}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="h-full"
                    >
                        {meals.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {meals.map((meal) => (
                                    <div key={meal.id} className="bg-gray-50 rounded-2xl p-4 hover:bg-red-50/50 transition-colors group cursor-pointer border border-transparent hover:border-red-100">
                                        <div className="flex items-center gap-4 mb-3">
                                            <div className="w-16 h-16 rounded-xl relative overflow-hidden bg-white shadow-sm shrink-0">
                                                <Image src={meal.image} alt={meal.title} fill className="object-cover" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">{meal.type}</p>
                                                <h4 className="font-bold text-gray-900 leading-tight group-hover:text-red-primary transition-colors line-clamp-2">{meal.title}</h4>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between text-xs font-medium text-gray-500 pt-3 border-t border-gray-200 group-hover:border-red-100">
                                            <span>{meal.calories} kcal</span>
                                            <span className="flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-gray-400" /> {meal.time}</span>
                                        </div>
                                    </div>
                                ))}

                                {/* Add Meal Placeholder Card */}
                                <button className="h-full min-h-[140px] rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:border-red-primary hover:text-red-primary hover:bg-red-50 transition-all gap-2">
                                    <Plus className="w-6 h-6" />
                                    <span className="font-semibold text-sm">Add Snack</span>
                                </button>
                            </div>
                        ) : (
                            <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center">
                                <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-4 text-gray-300">
                                    <Calendar className="w-10 h-10" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">No meals planned for {selectedDay}</h3>
                                <p className="text-gray-500 max-w-xs mx-auto mb-6">Enjoy your free day or add standard meals from your library.</p>
                                <button className="px-6 py-2.5 bg-red-primary text-white font-bold rounded-xl shadow-lg hover:bg-red-600 transition-colors">
                                    Copy from Previous Day
                                </button>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

        </div>
    );
}
