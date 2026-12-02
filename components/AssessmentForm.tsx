"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiCpu } from "react-icons/fi";
import { UserAssessment, FitnessGoal, ExperienceLevel } from "@/types/fitness";

interface Props {
  onGenerate: (data: UserAssessment) => void;
  isGenerating: boolean;
}

export default function AssessmentForm({ onGenerate, isGenerating }: Props) {
  const [form, setForm] = useState<UserAssessment>({
    age: 22,
    weightKg: 70,
    heightCm: 175,
    goal: "muscle-gain",
    level: "intermediate",
    daysPerWeek: 4,
    dietPreference: "non-veg",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(form);
  };

  return (
    <section id="assessment" className="border-t border-zinc-900 bg-zinc-950 py-20 px-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-yellow-500">
            Step 01 // Biometric Calibration
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
            AI Fitness <span className="text-yellow-500">Assessment</span>
          </h2>
          <p className="mt-3 text-zinc-400">
            Enter your metrics to calibrate your custom training split, macro targets, and recovery yoga.
          </p>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="grid gap-6 rounded-2xl border border-yellow-500/20 bg-black p-8 shadow-2xl md:grid-cols-2"
        >
          <div>
            <label className="mb-2 block text-sm text-zinc-400">Age (Years)</label>
            <input
              type="number"
              min={14}
              max={85}
              value={form.age}
              onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-400">Weight (kg)</label>
            <input
              type="number"
              min={35}
              max={200}
              value={form.weightKg}
              onChange={(e) => setForm({ ...form, weightKg: Number(e.target.value) })}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-400">Height (cm)</label>
            <input
              type="number"
              min={120}
              max={230}
              value={form.heightCm}
              onChange={(e) => setForm({ ...form, heightCm: Number(e.target.value) })}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-400">Primary Goal</label>
            <select
              value={form.goal}
              onChange={(e) => setForm({ ...form, goal: e.target.value as FitnessGoal })}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
            >
              <option value="muscle-gain">Muscle Hypertrophy</option>
              <option value="fat-loss">Fat Loss &amp; Conditioning</option>
              <option value="strength">Raw Strength</option>
              <option value="endurance">Athletic Endurance</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-400">Experience Level</label>
            <select
              value={form.level}
              onChange={(e) => setForm({ ...form, level: e.target.value as ExperienceLevel })}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
            >
              <option value="beginner">Beginner (0–6 Months)</option>
              <option value="intermediate">Intermediate (6–24 Months)</option>
              <option value="advanced">Advanced (2+ Years)</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-400">Dietary Preference</label>
            <select
              value={form.dietPreference}
              onChange={(e) =>
                setForm({ ...form, dietPreference: e.target.value as "veg" | "non-veg" | "vegan" })
              }
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-3 text-white focus:border-yellow-500 focus:outline-none"
            >
              <option value="non-veg">Non-Vegetarian</option>
              <option value="veg">Vegetarian</option>
              <option value="vegan">Vegan</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={isGenerating}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-500 py-4 font-bold text-black transition hover:bg-yellow-400 disabled:opacity-60"
            >
              <FiCpu className="text-lg" />
              {isGenerating ? "Synthesizing AI Protocol..." : "Generate Personalized AI Protocol"}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}