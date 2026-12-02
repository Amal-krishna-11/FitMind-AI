"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaSpa, FaPlay, FaRedo } from "react-icons/fa";
import { YogaPose } from "@/types/fitness";

export default function YogaCoach({ poses }: { poses: YogaPose[] }) {
  const [secondsLeft, setSecondsLeft] = useState(45);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [running, secondsLeft]);

  return (
    <section id="yoga" className="border-t border-zinc-900 bg-black py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-yellow-500">
              Step 04 // Mobility & Nervous System Recovery
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">
              AI <span className="text-yellow-500">Yoga Coach</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-yellow-500/30 bg-zinc-950 px-5 py-3">
            <div>
              <p className="text-xs text-zinc-400">Pose Hold Timer</p>
              <p className="text-2xl font-extrabold text-yellow-500">00:{secondsLeft.toString().padStart(2, "0")}</p>
            </div>
            <button
              onClick={() => setRunning(!running)}
              className="rounded-lg bg-yellow-500 p-3 text-black transition hover:bg-yellow-400"
              aria-label="Start Timer"
            >
              <FaPlay />
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setSecondsLeft(45);
              }}
              className="rounded-lg border border-zinc-700 p-3 text-zinc-300 hover:border-yellow-500"
              aria-label="Reset Timer"
            >
              <FaRedo />
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {poses.map((pose, idx) => (
            <motion.div
              key={pose.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition hover:border-yellow-500/40"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FaSpa className="text-yellow-500" />
                  <div>
                    <h3 className="text-lg font-bold text-white">{pose.name}</h3>
                    <p className="text-xs italic text-zinc-400">{pose.sanskrit}</p>
                  </div>
                </div>
                <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-400">
                  {pose.duration}
                </span>
              </div>
              <p className="mt-4 text-sm text-zinc-300">{pose.benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}