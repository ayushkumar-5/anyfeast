export const ACTIVITY_MULTIPLIERS = {
    Sedentary: 1.2,
    Light: 1.375,
    Moderate: 1.55,
    Active: 1.725,
    "Very Active": 1.9,
};

export const PACE_DEFICITS = {
    Slow: 250, // ~0.25kg/week
    Moderate: 500, // ~0.5kg/week
    Aggressive: 750, // ~0.75kg/week
    Max: 1000, // ~1kg/week
};

// Mifflin-St Jeor Equation
export function calculateBMR(
    weight: number, // kg
    height: number, // cm
    age: number,
    gender: "Male" | "Female" | "Other"
): number {
    let bmr = 10 * weight + 6.25 * height - 5 * age;

    if (gender === "Male") {
        bmr += 5;
    } else {
        bmr -= 161;
    }

    return Math.round(bmr);
}

export function calculateTDEE(bmr: number, activityLevel: keyof typeof ACTIVITY_MULTIPLIERS): number {
    return Math.round(bmr * ACTIVITY_MULTIPLIERS[activityLevel]);
}

export function calculateToImperial(kg: number, cm: number) {
    return {
        lbs: Math.round(kg * 2.20462),
        ft: Math.floor(cm / 30.48),
        in: Math.round((cm % 30.48) / 2.54),
    };
}

export function calculateToMetric(lbs: number, ft: number, inches: number) {
    return {
        kg: Math.round(lbs / 2.20462),
        cm: Math.round(ft * 30.48 + inches * 2.54),
    };
}
