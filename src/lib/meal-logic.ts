import { MealPlanState } from "@/context/MealPlanContext";

export interface MealItem {
    id: string;
    name: string;
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
    image: string;
}

export const VEG: MealItem[] = [
    { id: "v1", name: "Paneer Paratha & Curd", calories: 450, protein: "14g", carbs: "45g", fat: "22g", image: "https://source.unsplash.com/random/400x400/?paratha,indian" },
    { id: "v2", name: "Dal Tadka & Brown Rice", calories: 520, protein: "18g", carbs: "65g", fat: "12g", image: "https://source.unsplash.com/random/400x400/?dal,rice" },
    { id: "v3", name: "Masala Roasted Chickpeas", calories: 180, protein: "8g", carbs: "22g", fat: "6g", image: "https://source.unsplash.com/random/400x400/?chickpeas,salad" },
    { id: "v4", name: "Palak Paneer & Roti", calories: 480, protein: "20g", carbs: "35g", fat: "28g", image: "https://source.unsplash.com/random/400x400/?palak,paneer" },
    { id: "v5", name: "Vegetable Biryani", calories: 400, protein: "10g", carbs: "55g", fat: "15g", image: "https://source.unsplash.com/random/400x400/?biryani,rice" },
    { id: "v6", name: "Aloo Gobi & Chapati", calories: 350, protein: "8g", carbs: "40g", fat: "12g", image: "https://source.unsplash.com/random/400x400/?curry,vegetable" },
    { id: "v7", name: "Rajma Chawal", calories: 420, protein: "16g", carbs: "58g", fat: "14g", image: "https://source.unsplash.com/random/400x400/?beans,rice" },
    { id: "v8", name: "Mixed Veg & Quinoa", calories: 380, protein: "12g", carbs: "48g", fat: "14g", image: "https://source.unsplash.com/random/400x400/?quinoa,salad" },
];

export const NON_VEG: MealItem[] = [
    { id: "n1", name: "Masala Omelette & Toast", calories: 420, protein: "22g", carbs: "30g", fat: "20g", image: "https://source.unsplash.com/random/400x400/?omelette,breakfast" },
    { id: "n2", name: "Grilled Chicken Salad", calories: 550, protein: "45g", carbs: "12g", fat: "33g", image: "https://source.unsplash.com/random/400x400/?grilled,chicken,salad" },
    { id: "n3", name: "Greek Yogurt & Berries", calories: 150, protein: "15g", carbs: "18g", fat: "0g", image: "https://source.unsplash.com/random/400x400/?yogurt,berries" },
    { id: "n4", name: "Butter Chicken & Naan", calories: 600, protein: "35g", carbs: "45g", fat: "30g", image: "https://source.unsplash.com/random/400x400/?butter,chicken,naan" },
    { id: "n5", name: "Fish Curry & Rice", calories: 480, protein: "28g", carbs: "50g", fat: "18g", image: "https://source.unsplash.com/random/400x400/?fish,curry" },
    { id: "n6", name: "Chicken Tikka Wrap", calories: 450, protein: "30g", carbs: "35g", fat: "18g", image: "https://source.unsplash.com/random/400x400/?chicken,wrap" },
    { id: "n7", name: "Egg Bhurji & Paratha", calories: 380, protein: "20g", carbs: "32g", fat: "18g", image: "https://source.unsplash.com/random/400x400/?egg,indian" },
    { id: "n8", name: "Prawn Stir-Fry & Rice", calories: 420, protein: "32g", carbs: "42g", fat: "12g", image: "https://source.unsplash.com/random/400x400/?prawn,stirfry" },
];

export const VEGAN: MealItem[] = [
    { id: "ve1", name: "Tofu Scramble", calories: 380, protein: "18g", carbs: "20g", fat: "22g", image: "https://source.unsplash.com/random/400x400/?tofu,breakfast" },
    { id: "ve2", name: "Buddha Bowl", calories: 500, protein: "22g", carbs: "60g", fat: "18g", image: "https://source.unsplash.com/random/400x400/?buddha,bowl" },
    { id: "ve3", name: "Apple & Almond Butter", calories: 200, protein: "6g", carbs: "22g", fat: "12g", image: "https://source.unsplash.com/random/400x400/?apple,almond" },
    { id: "ve4", name: "Lentil Curry (Dal)", calories: 450, protein: "20g", carbs: "55g", fat: "10g", image: "https://source.unsplash.com/random/400x400/?lentil,curry" },
    { id: "ve5", name: "Vegan Burrito Bowl", calories: 520, protein: "20g", carbs: "65g", fat: "18g", image: "https://source.unsplash.com/random/400x400/?burrito,bowl" },
    { id: "ve6", name: "Smoothie Bowl", calories: 300, protein: "10g", carbs: "45g", fat: "8g", image: "https://source.unsplash.com/random/400x400/?smoothie,acai" },
    { id: "ve7", name: "Chickpea Buddha Bowl", calories: 420, protein: "18g", carbs: "52g", fat: "14g", image: "https://source.unsplash.com/random/400x400/?chickpea,salad" },
    { id: "ve8", name: "Vegan Poke Bowl", calories: 480, protein: "16g", carbs: "58g", fat: "20g", image: "https://source.unsplash.com/random/400x400/?poke,bowl" },
];

export function calculateMealPlan(state: MealPlanState) {
    // 1. Inputs
    const weight = Number(state.currentWeight) || 70;
    const height = Number(state.height) || 170;
    const age = Number(state.age) || 30;
    const gender = state.gender;

    // 2. BMR (Mifflin-St Jeor)
    // Men: 10W + 6.25H - 5A + 5
    // Women: 10W + 6.25H - 5A - 161
    let bmr = 10 * weight + 6.25 * height - 5 * age;
    if (gender === "Male") bmr += 5;
    else bmr -= 161;

    // 3. TDEE
    const multipliers: Record<string, number> = {
        "Sedentary": 1.2,
        "Light": 1.375,
        "Moderate": 1.55,
        "Active": 1.725,
        "Very Active": 1.9
    };
    const activityLevel = state.activityLevel || "Moderate";
    const tdee = Math.round(bmr * (multipliers[activityLevel] || 1.55));

    // 4. Goal math: subtract/add calories by pace (Slow -250 to Max -1000)
    const deficits: Record<string, number> = {
        "Slow": 250,
        "Moderate": 500,
        "Aggressive": 750,
        "Max": 1000,
    };
    let goalCalories = tdee;
    const pace = state.pace || "Moderate";
    const deficit = deficits[pace] || 500;

    if (state.targetWeight && Number(state.targetWeight) < weight) {
        goalCalories -= deficit;
    } else if (state.targetWeight && Number(state.targetWeight) > weight) {
        goalCalories += deficit;
    }

    // Safety floor
    if (goalCalories < 1200) goalCalories = 1200;

    // 5. Macros (30P / 40C / 30F split approx)
    const macros = {
        p: Math.round((goalCalories * 0.3) / 4),
        c: Math.round((goalCalories * 0.4) / 4),
        f: Math.round((goalCalories * 0.3) / 9),
    };

    // 6. Menu: 4 distinct meals from array matching dietType
    const diet = (state.dietType || "").toLowerCase();
    let sourceArray = VEG;
    if (diet.includes("non")) sourceArray = NON_VEG;
    else if (diet.includes("vegan")) sourceArray = VEGAN;

    const shuffled = [...sourceArray].sort(() => 0.5 - Math.random());
    const menu = shuffled.slice(0, 4);

    // 7. Projected goal date from weight delta (~7700 kcal per kg fat)
    const targetWeight = Number(state.targetWeight) || weight;
    let targetDate: string;
    if (targetWeight < weight && deficit > 0) {
        const kgToLose = weight - targetWeight;
        const daysToGoal = Math.max(1, Math.round((kgToLose * 7700) / deficit));
        targetDate = new Date(Date.now() + daysToGoal * 24 * 60 * 60 * 1000).toDateString();
    } else {
        targetDate = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toDateString();
    }

    const result = {
        bmr: Math.round(bmr),
        tdee,
        dailyCalories: Math.round(goalCalories),
        menu,
        macros,
        targetDate,
    };

    // Persistence
    if (typeof window !== 'undefined') {
        localStorage.setItem('anyfeast_plan', JSON.stringify(result));
    }

    return result;
}
