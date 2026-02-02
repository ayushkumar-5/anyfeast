"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Gender = "Male" | "Female" | "Other" | "";
export type UnitSystem = "Metric" | "Imperial";
export type ActivityLevel = "Sedentary" | "Light" | "Moderate" | "Active" | "Very Active" | "";
export type Pace = "Slow" | "Moderate" | "Aggressive" | "Max" | "";

export type CookingDayType = "veg" | "non-veg";

export interface CookingDay {
    day: string; // "Sun" | "Mon" | ...
    type: CookingDayType;
}

export interface MealPlanState {
    // Demographics
    country: string;
    gender: Gender;
    age: number | "";

    // Measurements
    unit: UnitSystem;
    height: number | ""; // cm
    currentWeight: number | ""; // kg
    targetWeight: number | ""; // kg
    pace: Pace;

    // Lifestyle
    activityLevel: ActivityLevel;
    activities: string[];

    // Diet
    dietType: string;
    allergies: string[];
    dislikes: string;

    // After Diet: Preferred Cuisines + Health Goals
    preferredCuisines: string[];
    healthGoals: string[];

    // Max Cooking Time + Chef Type
    maxCookingTime: string;
    chefType: string;

    // Main Heavy Meal + Cooking Frequency
    mainHeavyMealTime: string;
    cookingFrequency: string;

    // Food Preference: Cooking Days + Weekly Budget
    cookingDays: CookingDay[];
    weeklyBudget: number;

    // Computed (to be added later)
    bmr?: number;
    tdee?: number;
    dailyCalories?: number;
}

interface MealPlanContextType {
    state: MealPlanState;
    updateState: (updates: Partial<MealPlanState>) => void;
}

const defaultState: MealPlanState = {
    country: "India",
    gender: "",
    age: "",
    unit: "Metric",
    height: "",
    currentWeight: "",
    targetWeight: "",
    pace: "Moderate",
    activityLevel: "",
    activities: [],
    dietType: "",
    allergies: [],
    dislikes: "",
    preferredCuisines: [],
    healthGoals: [],
    maxCookingTime: "",
    chefType: "",
    mainHeavyMealTime: "",
    cookingFrequency: "",
    cookingDays: [],
    weeklyBudget: 1500,
};

const MealPlanContext = createContext<MealPlanContextType | undefined>(undefined);

export function MealPlanProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<MealPlanState>(defaultState);

    const updateState = (updates: Partial<MealPlanState>) => {
        setState((prev) => ({ ...prev, ...updates }));
    };

    return (
        <MealPlanContext.Provider value={{ state, updateState }}>
            {children}
        </MealPlanContext.Provider>
    );
}

export function useMealPlan() {
    const context = useContext(MealPlanContext);
    if (context === undefined) {
        throw new Error("useMealPlan must be used within a MealPlanProvider");
    }
    return context;
}
