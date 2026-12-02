"use client";

import { useState, useEffect } from "react";
import { FaDumbbell, FaCheckCircle, FaRegCircle, FaStopwatch, FaRedo } from "react-icons/fa";
import { WorkoutDay } from "@/types/fitness";

interface WorkoutPlannerProps {
  workouts: WorkoutDay[];
}

export default function WorkoutPlanner({ workouts }: WorkoutPlannerProps) {
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [activeTimerLabel, setActiveTimerLabel] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("fitmind_completed_exercises");
    if (saved) {
      setCompletedExercises(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    if (secondsLeft === null || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const safeIdx = selectedDayIdx < workouts.length ? selectedDayIdx : 0;
  const activeWorkout = workouts[safeIdx];

  if (!activeWorkout) return null;

  const toggleExercise = (exerciseName: string) => {
    const key = `${activeWorkout.day}-${exerciseName}`;
    const updated = { ...completedExercises, [key]: !completedExercises[key] };
    setCompletedExercises(updated);
    localStorage.setItem("fitmind_completed_exercises", JSON.stringify(updated));
  };

  const resetDayProgress = () => {
    const updated = { ...completedExercises };
    activeWorkout.exercises.forEach((ex) => {
      delete updated[`${activeWorkout.day}-${ex.name}`];
    });
    setCompletedExercises(updated);
    localStorage.setItem("fitmind_completed_exercises", JSON.stringify(updated));
  };

  const startRestTimer = (restStr: string, exerciseName: string) => {
    const parsedSeconds = parseInt(restStr.replace(/\D/g, ""), 10);
    const duration = !isNaN(parsedSeconds) && parsedSeconds > 0 ? parsedSeconds : 60;
    setActiveTimerLabel(exerciseName);
    setSecondsLeft(duration);
  };

  const completedCount = activeWorkout.exercises.filter(
    (ex) => completedExercises[`${activeWorkout.day}-${ex.name}`]
  ).length;
  const progressPct = Math.round((completedCount / activeWorkout.exercises.length) * 100);

  return (
    <section id="workouts" className="mx-auto max-w-6xl py-20 px-6">
      <div className="mb-10 text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-yellow-500">
          Step 02 // AI Training Split
        </span>
        <h2 className="mt-2 text-4xl font-extrabold text-white">
          Personalized <span className="text-yellow-500">Workout Protocol</span>
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          Tap any exercise to mark it complete or launch a rest countdown timer between sets.
        </p>
      </div>

      {/* DAY TABS */}
      <div className="mb-8 flex flex-wrap justify-center gap-3">
        {workouts.map((w, idx) => {
          const dayDone =
            w.exercises.length > 0 &&
            w.exercises.every((ex) => completedExercises[`${w.day}-${ex.name}`]);
          return (
            <button
              key={w.day}
              onClick={() => setSelectedDayIdx(idx)}
              className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition ${
                safeIdx === idx
                  ? "bg-yellow-500 text-black shadow-lg shadow-yellow-500/20"
                  : "border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-yellow-500/50"
              }`}
            >
              <span>{w.day}</span>
              {dayDone && (
                <FaCheckCircle
                  className={safeIdx === idx ? "text-black" : "text-emerald-400"}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* LIVE REST TIMER BANNER */}
      {secondsLeft !== null && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-yellow-500/40 bg-yellow-500/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <FaStopwatch className="text-2xl text-yellow-500" />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-yellow-500">
                Rest Timer • {activeTimerLabel}
              </p>
              <p className="text-2xl font-extrabold text-white">
                {secondsLeft > 0 ? `${secondsLeft}s remaining` : "Rest Complete — Next Set!"}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            {[60, 90, 120].map((sec) => (
              <button
                key={sec}
                onClick={() => setSecondsLeft(sec)}
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-bold text-zinc-200 hover:border-yellow-500"
              >
                {sec}s
              </button>
            ))}
            <button
              onClick={() => setSecondsLeft(null)}
              className="rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-bold text-zinc-300 hover:bg-zinc-700"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* WORKOUT CARD */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-500">
              <FaDumbbell size={20} />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white">{activeWorkout.day}</h3>
              <p className="text-sm text-yellow-500">{activeWorkout.focus}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs font-bold uppercase text-zinc-400">
                Session Progress ({completedCount}/{activeWorkout.exercises.length})
              </p>
              <div className="mt-1.5 h-2 w-36 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full bg-yellow-500 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
            <button
              onClick={resetDayProgress}
              title="Reset Day Checkboxes"
              className="rounded-lg border border-zinc-800 bg-zinc-900 p-2.5 text-zinc-400 transition hover:border-yellow-500 hover:text-yellow-500"
            >
              <FaRedo size={13} />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {activeWorkout.exercises.map((ex) => {
            const isDone = !!completedExercises[`${activeWorkout.day}-${ex.name}`];
            return (
              <div
                key={ex.name}
                className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-4 transition ${
                  isDone
                    ? "border-emerald-500/30 bg-emerald-950/15"
                    : "border-zinc-800/90 bg-zinc-900/50 hover:border-zinc-700"
                }`}
              >
                <button
                  onClick={() => toggleExercise(ex.name)}
                  className="flex items-center gap-3 text-left"
                >
                  {isDone ? (
                    <FaCheckCircle className="shrink-0 text-lg text-emerald-400" />
                  ) : (
                    <FaRegCircle className="shrink-0 text-lg text-zinc-500" />
                  )}
                  <span
                    className={`font-bold ${
                      isDone ? "text-zinc-400 line-through" : "text-white"
                    }`}
                  >
                    {ex.name}
                  </span>
                </button>

                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <span className="rounded-md bg-zinc-800 px-3 py-1.5 text-zinc-200">
                    {ex.sets} Sets
                  </span>
                  <span className="rounded-md bg-zinc-800 px-3 py-1.5 text-yellow-400">
                    {ex.reps} Reps
                  </span>
                  {ex.rest !== "—" && (
                    <button
                      onClick={() => startRestTimer(ex.rest, ex.name)}
                      className="flex items-center gap-1.5 rounded-md border border-yellow-500/30 bg-yellow-500/10 px-3 py-1.5 text-yellow-400 transition hover:bg-yellow-500 hover:text-black"
                    >
                      <FaStopwatch />
                      <span>Rest {ex.rest}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}