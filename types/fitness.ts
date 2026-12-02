export type FitnessGoal = "fat-loss" | "muscle-gain" | "strength" | "endurance";
export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export interface UserAssessment {
  age: number;
  weightKg: number;
  heightCm: number;
  goal: FitnessGoal;
  level: ExperienceLevel;
  daysPerWeek: number;
  dietPreference: "veg" | "non-veg" | "vegan";
}

export interface WorkoutDay {
  day: string;
  focus: string;
  exercises: { name: string; sets: string; reps: string; rest: string }[];
}

export interface MealItem {
  meal: string;
  items: string;
  calories: number;
  protein: string;
}

export interface YogaPose {
  name: string;
  sanskrit: string;
  duration: string;
  benefit: string;
}