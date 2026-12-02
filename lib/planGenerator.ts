import {
  UserAssessment,
  WorkoutDay,
  MealItem,
  YogaPose,
} from "@/types/fitness";

export interface GeneratedFitnessPlan {
  calories: number;
  proteinGrams: number;
  workouts: WorkoutDay[];
  meals: MealItem[];
  yoga: YogaPose[];
}

export function generateLocalAIPlan(user: UserAssessment): GeneratedFitnessPlan {
  const baseCalories = Math.round(user.weightKg * 30);
  const calories =
    user.goal === "fat-loss"
      ? baseCalories - 450
      : user.goal === "muscle-gain"
      ? baseCalories + 350
      : baseCalories + 100;

  const proteinGrams = Math.round(
    user.weightKg * (user.goal === "muscle-gain" ? 2.0 : 1.7)
  );

  const repRange =
    user.goal === "strength"
      ? "4–6"
      : user.goal === "fat-loss"
      ? "12–15"
      : "8–12";

  const fullWeekWorkouts: WorkoutDay[] = [
    {
      day: "Day 1",
      focus: "Chest, Front Delts & Triceps (Push A)",
      exercises: [
        { name: "Barbell Bench Press", sets: "4", reps: repRange, rest: "90s" },
        { name: "Incline Dumbbell Press", sets: "3", reps: "10–12", rest: "75s" },
        { name: "Seated Dumbbell Shoulder Press", sets: "3", reps: "10", rest: "75s" },
        { name: "Cable Crossovers", sets: "3", reps: "12–15", rest: "60s" },
        { name: "Rope Tricep Pushdowns", sets: "3", reps: "12–15", rest: "60s" },
      ],
    },
    {
      day: "Day 2",
      focus: "Back, Rear Delts & Biceps (Pull A)",
      exercises: [
        { name: "Deadlifts / Rack Pulls", sets: "4", reps: user.goal === "strength" ? "5" : "8", rest: "120s" },
        { name: "Wide-Grip Lat Pulldown", sets: "4", reps: "10–12", rest: "75s" },
        { name: "Chest-Supported Dumbbell Row", sets: "3", reps: "10–12", rest: "75s" },
        { name: "Rear Delt Face Pulls", sets: "3", reps: "15", rest: "60s" },
        { name: "EZ-Bar Bicep Curls", sets: "3", reps: "12", rest: "60s" },
      ],
    },
    {
      day: "Day 3",
      focus: "Quads, Hamstrings, Calves & Core (Legs A)",
      exercises: [
        { name: "Barbell Back Squats", sets: "4", reps: repRange, rest: "120s" },
        { name: "Romanian Deadlifts", sets: "3", reps: "10", rest: "90s" },
        { name: "Leg Press", sets: "3", reps: "12–15", rest: "75s" },
        { name: "Standing Calf Raises", sets: "4", reps: "15", rest: "45s" },
        { name: "Hanging Leg Raises", sets: "3", reps: "15", rest: "45s" },
      ],
    },
    {
      day: "Day 4",
      focus: "Shoulders, Upper Chest & Arms (Push B)",
      exercises: [
        { name: "Standing Overhead Barbell Press", sets: "4", reps: repRange, rest: "90s" },
        { name: "Dumbbell Lateral Raises", sets: "4", reps: "15", rest: "45s" },
        { name: "Machine Chest Press", sets: "3", reps: "10–12", rest: "75s" },
        { name: "Overhead Cable Tricep Extension", sets: "3", reps: "12", rest: "60s" },
        { name: "Dips (Weighted or Bodyweight)", sets: "3", reps: "10–12", rest: "75s" },
      ],
    },
    {
      day: "Day 5",
      focus: "Upper Back Thickness, Lats & Biceps (Pull B)",
      exercises: [
        { name: "Pull-Ups / Assisted Pull-Ups", sets: "4", reps: "8–10", rest: "90s" },
        { name: "Barbell Bent-Over Rows", sets: "4", reps: "8–10", rest: "90s" },
        { name: "Seated Cable Row (Neutral Grip)", sets: "3", reps: "12", rest: "60s" },
        { name: "Incline Dumbbell Curls", sets: "3", reps: "12", rest: "60s" },
        { name: "Hammer Curls", sets: "3", reps: "12", rest: "60s" },
      ],
    },
    {
      day: "Day 6",
      focus: "Posterior Chain, Glutes, Conditioning & Abs (Legs B)",
      exercises: [
        { name: "Bulgarian Split Squats", sets: "3", reps: "10 / leg", rest: "75s" },
        { name: "Seated Hamstring Leg Curls", sets: "4", reps: "12–15", rest: "60s" },
        { name: "Leg Extensions", sets: "3", reps: "12–15", rest: "60s" },
        { name: "Cable Woodchoppers / Plank", sets: "3", reps: "45s", rest: "45s" },
        { name: "HIIT Treadmill Sprints / Finisher", sets: "6", reps: "30s sprint / 60s walk", rest: "60s" },
      ],
    },
    {
      day: "Day 7",
      focus: "Active Recovery, Mobility & Deep Yoga",
      exercises: [
        { name: "Brisk Outdoor Walk / Zone 2 Cycling", sets: "1", reps: "30 mins", rest: "—" },
        { name: "Full-Body Foam Rolling", sets: "1", reps: "10 mins", rest: "—" },
        { name: "AI Yoga Flow (See Yoga Section Below)", sets: "1", reps: "20 mins", rest: "—" },
      ],
    },
  ];

  const selectedDays = Math.min(Math.max(user.daysPerWeek || 6, 3), 7);
  const workouts = fullWeekWorkouts.slice(0, selectedDays);

  const mealsByDiet: Record<UserAssessment["dietPreference"], MealItem[]> = {
    "non-veg": [
      { meal: "Breakfast", items: "4 Egg Whites + 2 Whole Eggs, Oats with Chia Seeds & Banana", calories: Math.round(calories * 0.25), protein: `${Math.round(proteinGrams * 0.25)}g` },
      { meal: "Lunch", items: "Grilled Chicken Breast (180g), Brown Rice, Steamed Broccoli", calories: Math.round(calories * 0.35), protein: `${Math.round(proteinGrams * 0.38)}g` },
      { meal: "Pre-Workout", items: "Greek Yogurt, Honey, Handful of Almonds", calories: Math.round(calories * 0.15), protein: `${Math.round(proteinGrams * 0.12)}g` },
      { meal: "Dinner", items: "Pan-Seared Fish / Lean Chicken, Quinoa & Mixed Greens", calories: Math.round(calories * 0.25), protein: `${Math.round(proteinGrams * 0.25)}g` },
    ],
    veg: [
      { meal: "Breakfast", items: "Whey Protein Shake, Rolled Oats, Peanut Butter & Berries", calories: Math.round(calories * 0.25), protein: `${Math.round(proteinGrams * 0.28)}g` },
      { meal: "Lunch", items: "Grilled Paneer Tikka (150g), Dal Tadka, Jeera Rice & Salad", calories: Math.round(calories * 0.35), protein: `${Math.round(proteinGrams * 0.34)}g` },
      { meal: "Pre-Workout", items: "Roasted Chickpeas (Chana) & Banana", calories: Math.round(calories * 0.15), protein: `${Math.round(proteinGrams * 0.12)}g` },
      { meal: "Dinner", items: "Soya Chunks Stir-Fry, 2 Multigrain Rotis & Curd", calories: Math.round(calories * 0.25), protein: `${Math.round(proteinGrams * 0.26)}g` },
    ],
    vegan: [
      { meal: "Breakfast", items: "Pea Protein Smoothie, Oats, Flaxseeds & Almond Butter", calories: Math.round(calories * 0.25), protein: `${Math.round(proteinGrams * 0.28)}g` },
      { meal: "Lunch", items: "Crispy Tofu Bowl (180g), Quinoa, Black Beans & Avocado", calories: Math.round(calories * 0.35), protein: `${Math.round(proteinGrams * 0.35)}g` },
      { meal: "Pre-Workout", items: "Edamame & Apple Slices", calories: Math.round(calories * 0.15), protein: `${Math.round(proteinGrams * 0.13)}g` },
      { meal: "Dinner", items: "Lentil & Chickpea Curry with Brown Rice & Spinach", calories: Math.round(calories * 0.25), protein: `${Math.round(proteinGrams * 0.24)}g` },
    ],
  };

  const yoga: YogaPose[] = [
    { name: "Downward-Facing Dog", sanskrit: "Adho Mukha Svanasana", duration: "60 sec × 3", benefit: "Decompresses spine and lengthens tight hamstrings & calves post-lifting." },
    { name: "Low Lunge Hip Opener", sanskrit: "Anjaneyasana", duration: "45 sec / side", benefit: "Releases hip flexors tightened from heavy squats and desk sitting." },
    { name: "Cobra Thoracic Extension", sanskrit: "Bhujangasana", duration: "45 sec × 3", benefit: "Opens chest and anterior deltoids after pressing sessions." },
    { name: "Legs-Up-The-Wall", sanskrit: "Viparita Karani", duration: "3 mins", benefit: "Accelerates lower-body venous return and nervous system recovery." },
  ];

  return {
    calories,
    proteinGrams,
    workouts,
    meals: mealsByDiet[user.dietPreference],
    yoga,
  };
}