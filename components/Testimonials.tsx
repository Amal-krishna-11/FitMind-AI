"use client";

import { FaStar } from "react-icons/fa";

const reviews = [
  {
    name: "Arjun R.",
    role: "Software Engineer • Lost 9 kg in 12 Weeks",
    quote:
      "FitMind AI adjusted my macros automatically whenever my weight plateaued. The Indian vegetarian high-protein meal options made sticking to my deficit effortless.",
  },
  {
    name: "Sneha M.",
    role: "Competitive Runner • Mobility & Strength",
    quote:
      "Combining progressive lower-body lifting with 15-minute post-run yoga flows completely eliminated my lower-back stiffness.",
  },
  {
    name: "Vikram K.",
    role: "College Athlete • +4.5 kg Lean Mass",
    quote:
      "Having my push-pull-legs split, rest timers, and protein targets calibrated in one black-and-gold dashboard feels like having a personal strength coach 24/7.",
  },
];

export default function Testimonials() {
  return (
    <section className="border-t border-zinc-900 bg-black py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-yellow-500">
            Proven Transformations
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
            Trusted by Dedicated <span className="text-yellow-500">Athletes</span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8 transition hover:border-yellow-500/40"
            >
              <div className="flex gap-1 text-yellow-500">
                {[...Array(5)].map((_, idx) => (
                  <FaStar key={idx} />
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                &ldquo;{r.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-zinc-900 pt-4">
                <p className="font-bold text-white">{r.name}</p>
                <p className="text-xs text-yellow-500">{r.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}