"use client";

import { motion } from "framer-motion";
import { FaAppleAlt, FaFire } from "react-icons/fa";
import { MealItem } from "@/types/fitness";

interface Props {
  meals: MealItem[];
  calories: number;
  proteinGrams: number;
}

export default function DietPlanner({ meals, calories, proteinGrams }: Props) {
  return (
    <section id="diet" className="border-t border-zinc-900 bg-zinc-950 py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-yellow-500">
              Step 03 // Precision Macros
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
              Smart <span className="text-yellow-500">Diet Planner</span>
            </h2>
          </div>

          <div className="flex gap-4">
            <div className="rounded-xl border border-yellow-500/30 bg-black px-5 py-3">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <FaFire className="text-yellow-500" /> Daily Target
              </div>
              <p className="mt-1 text-xl font-bold text-white">{calories} kcal</p>
            </div>
            <div className="rounded-xl border border-yellow-500/30 bg-black px-5 py-3">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <FaAppleAlt className="text-yellow-500" /> Protein Goal
              </div>
              <p className="mt-1 text-xl font-bold text-yellow-500">{proteinGrams}g / day</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {meals.map((m, i) => (
            <motion.div
              key={m.meal}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl border border-zinc-800 bg-black p-6 transition hover:border-yellow-500/40"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-yellow-500/10 px-3 py-1 text-xs font-bold uppercase text-yellow-400">
                  {m.meal}
                </span>
                <span className="text-xs text-zinc-400">
                  {m.calories} kcal • <strong className="text-white">{m.protein} protein</strong>
                </span>
              </div>
              <p className="mt-4 text-base text-zinc-200">{m.items}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}