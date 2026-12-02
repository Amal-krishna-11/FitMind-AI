"use client";

import { useState, useEffect } from "react";
import { FaFire, FaDrumstickBite, FaTint, FaWeight, FaPlus, FaMinus } from "react-icons/fa";
import { UserAssessment } from "@/types/fitness";

interface FitnessDashboardProps {
  user: UserAssessment;
  calories: number;
  proteinGrams: number;
}

export default function FitnessDashboard({
  user,
  calories,
  proteinGrams,
}: FitnessDashboardProps) {
  const [waterGlasses, setWaterGlasses] = useState(4);
  const [loggedCalories, setLoggedCalories] = useState(0);
  const [currentWeight, setCurrentWeight] = useState(user.weightKg);

  useEffect(() => {
    const saved = localStorage.getItem("fitmind_daily_tracker");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (typeof parsed.waterGlasses === "number") setWaterGlasses(parsed.waterGlasses);
      if (typeof parsed.loggedCalories === "number") setLoggedCalories(parsed.loggedCalories);
      if (typeof parsed.currentWeight === "number") setCurrentWeight(parsed.currentWeight);
    }
  }, []);

  useEffect(() => {
    setCurrentWeight(user.weightKg);
  }, [user.weightKg]);

  const persistTracker = (water: number, cals: number, weight: number) => {
    localStorage.setItem(
      "fitmind_daily_tracker",
      JSON.stringify({ waterGlasses: water, loggedCalories: cals, currentWeight: weight })
    );
  };

  const updateWater = (delta: number) => {
    const next = Math.min(Math.max(waterGlasses + delta, 0), 16);
    setWaterGlasses(next);
    persistTracker(next, loggedCalories, currentWeight);
  };

  const addCalories = (amount: number) => {
    const next = Math.max(loggedCalories + amount, 0);
    setLoggedCalories(next);
    persistTracker(waterGlasses, next, currentWeight);
  };

  const updateWeight = (delta: number) => {
    const next = Math.round((currentWeight + delta) * 10) / 10;
    setCurrentWeight(next);
    persistTracker(waterGlasses, loggedCalories, next);
  };

  const bmi = (currentWeight / Math.pow(user.heightCm / 100, 2)).toFixed(1);
  const caloriePct = Math.min(Math.round((loggedCalories / calories) * 100), 100);
  const waterGoal = 10;
  const waterPct = Math.min(Math.round((waterGlasses / waterGoal) * 100), 100);

  return (
    <section id="dashboard" className="mx-auto max-w-6xl py-20 px-6">
      <div className="mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-yellow-500">
          Step 05 // Live Biometric & Habit Command
        </span>
        <h2 className="mt-2 text-4xl font-extrabold text-white">
          Performance <span className="text-yellow-500">Dashboard</span>
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          Log your daily hydration, meal intake, and body weight check-ins in real time.
        </p>
      </div>

      {/* TOP KPI CARDS */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-zinc-400">Daily Calorie Target</span>
            <FaFire className="text-yellow-500" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">{calories} kcal</p>
          <p className="mt-1 text-xs text-zinc-400">
            Logged today: <span className="font-bold text-yellow-400">{loggedCalories} kcal</span>
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-zinc-400">Protein Goal</span>
            <FaDrumstickBite className="text-yellow-500" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">{proteinGrams}g</p>
          <p className="mt-1 text-xs text-zinc-400 capitalize">
            Optimized for {user.goal.replace("-", " ")}
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-zinc-400">Hydration</span>
            <FaTint className="text-sky-400" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">
            {waterGlasses} / {waterGoal} <span className="text-base font-medium text-zinc-400">glasses</span>
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            {(waterGlasses * 0.25).toFixed(2)}L of 2.50L target
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-zinc-400">Current Weight & BMI</span>
            <FaWeight className="text-yellow-500" />
          </div>
          <p className="mt-3 text-3xl font-extrabold text-white">{currentWeight} kg</p>
          <p className="mt-1 text-xs text-zinc-400">
            BMI: <span className="font-bold text-white">{bmi}</span> • {user.daysPerWeek}d/wk split
          </p>
        </div>
      </div>

      {/* INTERACTIVE DAILY LOGGERS */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* CALORIE LOGGER */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Calorie Intake Log
            </h3>
            <span className="text-xs font-bold text-yellow-500">{caloriePct}%</span>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
            <div
              className="h-full bg-yellow-500 transition-all duration-300"
              style={{ width: `${caloriePct}%` }}
            />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {[250, 500, 750].map((kcal) => (
              <button
                key={kcal}
                onClick={() => addCalories(kcal)}
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-bold text-white transition hover:border-yellow-500 hover:text-yellow-400"
              >
                +{kcal} kcal
              </button>
            ))}
            <button
              onClick={() => addCalories(-loggedCalories)}
              className="rounded-lg bg-zinc-800 px-3 py-2 text-xs font-bold text-zinc-400 hover:text-white"
            >
              Reset
            </button>
          </div>
        </div>

        {/* HYDRATION LOGGER */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Water Intake (250ml)
            </h3>
            <span className="text-xs font-bold text-sky-400">{waterPct}%</span>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
            <div
              className="h-full bg-sky-400 transition-all duration-300"
              style={{ width: `${waterPct}%` }}
            />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <button
              onClick={() => updateWater(-1)}
              className="flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-bold text-white hover:border-sky-400"
            >
              <FaMinus /> 1 Glass
            </button>
            <button
              onClick={() => updateWater(1)}
              className="flex items-center gap-1 rounded-lg bg-sky-500 px-4 py-2 text-xs font-bold text-black hover:bg-sky-400"
            >
              <FaPlus /> 1 Glass
            </button>
          </div>
        </div>

        {/* WEIGHT CHECK-IN */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Body Weight Check-In
            </h3>
            <span className="text-xs font-bold text-yellow-500">{currentWeight} kg</span>
          </div>
          <p className="mt-2 text-xs text-zinc-400">
            Adjust daily morning weight to monitor lean gain or fat-loss trend.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={() => updateWeight(-0.2)}
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-bold text-white hover:border-yellow-500"
            >
              -0.2 kg
            </button>
            <button
              onClick={() => updateWeight(0.2)}
              className="rounded-lg bg-yellow-500 px-4 py-2 text-xs font-bold text-black hover:bg-yellow-400"
            >
              +0.2 kg
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}