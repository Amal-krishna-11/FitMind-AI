"use client";

import { FaCheck } from "react-icons/fa";

const plans = [
  {
    name: "Starter",
    price: "₹0",
    period: "/month",
    desc: "Essential AI assessment and starter routines.",
    features: [
      "Basic AI Biometric Assessment",
      "3-Day Workout Split Generator",
      "Daily Calorie & Protein Calculator",
      "Core Yoga Mobility Flows",
    ],
    featured: false,
  },
  {
    name: "Pro Athlete",
    price: "₹499",
    period: "/month",
    desc: "Full Gemini AI coaching, adaptive macros, and progress analytics.",
    features: [
      "Unlimited Gemini AI Workout & Diet Regeneration",
      "Personalized Veg / Non-Veg / Vegan Meal Plans",
      "Interactive Progress Dashboard & Cloud Sync",
      "Custom Post-Workout Yoga & Recovery Routines",
      "24/7 AI Form & Nutrition Chat Coach",
    ],
    featured: true,
  },
  {
    name: "Elite 1-on-1",
    price: "₹1,499",
    period: "/month",
    desc: "For serious body recomposition and athletic peaking.",
    features: [
      "Everything in Pro Athlete",
      "Weekly AI Periodization & Deload Adjustments",
      "Bloodwork & Supplement Timing Insights",
      "Priority Coach Check-Ins",
    ],
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-zinc-900 bg-zinc-950 py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-yellow-500">
            Membership Tiers
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
            Invest in Your <span className="text-yellow-500">Peak Physique</span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col justify-between rounded-2xl border p-8 ${
                p.featured
                  ? "border-yellow-500 bg-black shadow-2xl shadow-yellow-500/10"
                  : "border-zinc-800 bg-black"
              }`}
            >
              <div>
                {p.featured && (
                  <span className="mb-4 inline-block rounded-full bg-yellow-500 px-3 py-1 text-xs font-bold uppercase text-black">
                    Most Popular
                  </span>
                )}
                <h3 className="text-2xl font-bold text-white">{p.name}</h3>
                <p className="mt-2 text-sm text-zinc-400">{p.desc}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-yellow-500">{p.price}</span>
                  <span className="text-sm text-zinc-400">{p.period}</span>
                </div>

                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-zinc-300">
                      <FaCheck className="mt-1 shrink-0 text-yellow-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#assessment"
                className={`mt-8 block rounded-xl py-3 text-center font-bold transition ${
                  p.featured
                    ? "bg-yellow-500 text-black hover:bg-yellow-400"
                    : "border border-zinc-700 text-white hover:border-yellow-500 hover:text-yellow-400"
                }`}
              >
                Choose {p.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}