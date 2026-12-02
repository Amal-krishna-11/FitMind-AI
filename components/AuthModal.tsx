"use client";

import { useState, useEffect } from "react";
import { FaTimes, FaUser, FaHistory, FaCheckCircle, FaSignOutAlt } from "react-icons/fa";
import { UserAssessment } from "@/types/fitness";
import { GeneratedFitnessPlan } from "@/lib/planGenerator";

interface SavedPlanRecord {
  id: number;
  assessment: UserAssessment;
  plan: GeneratedFitnessPlan;
  created_at: string;
}

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: { name: string; email: string } | null;
  token: string | null;
  onAuthSuccess: (user: { name: string; email: string }, token: string) => void;
  onLogout: () => void;
  onLoadSavedPlan: (assessment: UserAssessment, plan: GeneratedFitnessPlan) => void;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function AuthModal({
  isOpen,
  onClose,
  user,
  token,
  onAuthSuccess,
  onLogout,
  onLoadSavedPlan,
}: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [savedPlans, setSavedPlans] = useState<SavedPlanRecord[]>([]);
  const [loadingPlans, setLoadingPlans] = useState(false);

  useEffect(() => {
    if (isOpen && token) {
      setLoadingPlans(true);
      fetch(`${API_URL}/api/plans`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setSavedPlans(data.plans || []))
        .catch(() => setSavedPlans([]))
        .finally(() => setLoadingPlans(false));
    }
  }, [isOpen, token]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const endpoint = mode === "signup" ? "/api/auth/signup" : "/api/auth/login";
    const body = mode === "signup" ? { name, email, password } : { email, password };

    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.detail || "Authentication failed");
      } else {
        onAuthSuccess(data.user, data.token);
        setName("");
        setEmail("");
        setPassword("");
      }
    } catch {
      setError(`Cannot reach backend on ${API_URL}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl border border-yellow-500/30 bg-zinc-950 p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white"
        >
          <FaTimes size={18} />
        </button>

        {user && token ? (
          <div>
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500 font-bold text-black">
                  <FaUser />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">{user.name}</h3>
                  <p className="text-xs text-zinc-400">{user.email}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="flex items-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:border-red-500 hover:text-red-400"
              >
                <FaSignOutAlt /> Logout
              </button>
            </div>

            <div className="mt-5">
              <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-yellow-500">
                <FaHistory /> Saved AI Protocols ({savedPlans.length})
              </h4>

              {loadingPlans ? (
                <p className="mt-4 text-sm text-zinc-400">Loading saved plans...</p>
              ) : savedPlans.length === 0 ? (
                <p className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-sm text-zinc-400">
                  No saved plans yet. Generate an AI protocol and click{" "}
                  <span className="font-semibold text-yellow-500">Save Protocol</span>{" "}
                  to store it here!
                </p>
              ) : (
                <div className="mt-3 max-h-72 space-y-3 overflow-y-auto pr-1">
                  {savedPlans.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/70 p-4"
                    >
                      <div>
                        <p className="text-sm font-bold text-white capitalize">
                          {item.assessment.goal.replace("-", " ")} •{" "}
                          {item.plan.workouts.length}-Day Split
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-400">
                          {item.plan.calories} kcal • {item.plan.proteinGrams}g protein •{" "}
                          {item.assessment.dietPreference.toUpperCase()}
                        </p>
                        <p className="mt-1 text-[11px] text-zinc-500">{item.created_at}</p>
                      </div>
                      <button
                        onClick={() => {
                          onLoadSavedPlan(item.assessment, item.plan);
                          onClose();
                        }}
                        className="flex items-center gap-1 rounded-lg bg-yellow-500 px-3 py-2 text-xs font-bold text-black hover:bg-yellow-400"
                      >
                        <FaCheckCircle /> Load
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div>
            <h3 className="text-2xl font-extrabold text-white">
              {mode === "login" ? "Member Login" : "Create FitMind Account"}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Sign in to save your personalized 6-day workouts and macro protocols.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {mode === "signup" && (
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase text-zinc-400">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Amal Krishna"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white focus:border-yellow-500 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-zinc-400">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white focus:border-yellow-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase text-zinc-400">
                  Password
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-white focus:border-yellow-500 focus:outline-none"
                />
              </div>

              {error && (
                <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-yellow-500 py-3 text-sm font-bold text-black transition hover:bg-yellow-400 disabled:opacity-50"
              >
                {loading
                  ? "Please wait..."
                  : mode === "login"
                  ? "Sign In"
                  : "Create Account"}
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-zinc-400">
              {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                onClick={() => {
                  setMode(mode === "login" ? "signup" : "login");
                  setError("");
                }}
                className="font-bold text-yellow-500 hover:underline"
              >
                {mode === "login" ? "Sign Up" : "Log In"}
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}