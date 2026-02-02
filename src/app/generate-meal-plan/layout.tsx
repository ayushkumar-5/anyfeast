"use client";

import { MealPlanProvider } from "@/context/MealPlanContext";

export default function MealPlanLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <MealPlanProvider>{children}</MealPlanProvider>;
}
