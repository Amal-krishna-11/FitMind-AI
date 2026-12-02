"use client";

import { useState, useEffect } from "react";
import { FaDumbbell, FaAppleAlt, FaSpa, FaBookmark } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import AssessmentForm from "@/components/AssessmentForm";
import WorkoutPlanner from "@/components/WorkoutPlanner";
import DietPlanner from "@/components/DietPlanner";
import YogaCoach from "@/components/YogaCoach";
import FitnessDashboard from "@/components/FitnessDashboard";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import AIChatDrawer from "@/components/AIChatDrawer";
import AuthModal from "@/components/AuthModal";
import Footer from "@/components/Footer";
import { UserAssessment } from "@/types/fitness";
import { generateLocalAIPlan, GeneratedFitnessPlan } from "@/lib/planGenerator";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function Home() {
  const defaultUser: UserAssessment = {
    age: 22,
    weightKg: 70,
    heightCm: 175,
    goal: "muscle-gain",
    level: "intermediate",
    daysPerWeek: 6,
    dietPreference: "non-veg",
  };

  const [userProfile, setUserProfile] = useState<UserAssessment>(defaultUser);
  const [plan, setPlan] = useState<GeneratedFitnessPlan>(() =>
    generateLocalAIPlan(defaultUser)
  );
  const [planSource, setPlanSource] = useState<"default" | "ai" | "fallback">("default");
  const [isGenerating, setIsGenerating] = useState(false);

  const [authUser, setAuthUser] = useState<{ name: string; email: string } | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");

  useEffect(() => {
    const savedToken = localStorage.getItem("fitmind_token");
    const savedUser = localStorage.getItem("fitmind_user");
    if (savedToken && savedUser) {
      setAuthToken(savedToken);
      setAuthUser(JSON.parse(savedUser));
    }
  }, []);

  const handleAuthSuccess = (user: { name: string; email: string }, token: string) => {
    setAuthUser(user);
    setAuthToken(token);
    localStorage.setItem("fitmind_token", token);
    localStorage.setItem("fitmind_user", JSON.stringify(user));
  };

  const handleLogout = () => {
    setAuthUser(null);
    setAuthToken(null);
    localStorage.removeItem("fitmind_token");
    localStorage.removeItem("fitmind_user");
  };

  const handleSaveProtocol = async () => {
    if (!authToken) {
      setAuthOpen(true);
      return;
    }
    setSaveStatus("Saving...");
    try {
      const res = await fetch(`${API_URL}/api/plans/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ assessment: userProfile, plan }),
      });
      if (res.ok) {
        setSaveStatus("Saved to your account!");
      } else {
        setSaveStatus("Failed to save — please log in again.");
      }
    } catch {
      setSaveStatus("Backend offline.");
    }
    setTimeout(() => setSaveStatus(""), 3500);
  };

  const handleGenerate = async (data: UserAssessment) => {
    setUserProfile(data);
    setIsGenerating(true);

    try {
      const res = await fetch(`${API_URL}/api/generate-plan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        const aiPlan: GeneratedFitnessPlan = await res.json();
        setPlan(aiPlan);
        setPlanSource("ai");
      } else {
        setPlan(generateLocalAIPlan(data));
        setPlanSource("fallback");
      }
    } catch {
      setPlan(generateLocalAIPlan(data));
      setPlanSource("fallback");
    } finally {
      setIsGenerating(false);
      document.getElementById("workouts")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar user={authUser} onOpenAuth={() => setAuthOpen(true)} />

      {/* HERO */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden px-6">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/85 to-black/35" />

        <div className="relative z-10 mx-auto w-full max-w-7xl py-20">
          <p className="text-sm font-bold uppercase tracking-widest text-white">
            Build Strength. Build Confidence.
          </p>

          <h1 className="mt-3 text-5xl font-extrabold leading-tight text-white md:text-7xl">
            BECOME <br />
            <span className="text-yellow-500">YOUR BEST</span>
          </h1>

          <div className="mt-4 h-1 w-16 bg-yellow-500" />

          <p className="mt-6 max-w-xl text-base text-gray-300 md:text-lg">
            AI-powered custom workouts, precision nutrition, and recovery yoga
            calibrated specifically for your physique and performance goals.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#assessment"
              className="rounded-lg bg-yellow-500 px-8 py-4 font-bold text-black transition hover:bg-yellow-400"
            >
              Start Your Journey →
            </a>
            <button
              onClick={() => setAuthOpen(true)}
              className="rounded-lg border border-zinc-600 bg-black/60 px-8 py-4 font-bold text-white backdrop-blur-sm transition hover:border-yellow-500 hover:text-yellow-400"
            >
              {authUser ? "View Saved Protocols" : "Member Login / Sign Up"}
            </button>
          </div>
        </div>
      </section>

      {/* OUR PROGRAMS */}
      <section id="features" className="mx-auto max-w-7xl py-20 px-6">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-yellow-500">
            Our AI Programs
          </span>
          <h2 className="mt-2 text-4xl font-extrabold text-white">
            TRAIN. FOCUS. <span className="text-yellow-500">ACHIEVE.</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "STRENGTH TRAINING",
              desc: "Build lean muscle and increase overall strength with AI progressive overload.",
              img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
              href: "#workouts",
              icon: <FaDumbbell size={26} className="text-yellow-500" />,
            },
            {
              title: "SMART NUTRITION",
              desc: "Effective fat loss & hypertrophy meal plans tailored to your exact macros.",
              img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
              href: "#diet",
              icon: <FaAppleAlt size={26} className="text-yellow-500" />,
            },
            {
              title: "FUNCTIONAL & HIIT",
              desc: "Improve conditioning, stamina, and explosive everyday athletic performance.",
              img: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80",
              href: "#workouts",
              icon: <FaDumbbell size={26} className="text-yellow-500" />,
            },
            {
              title: "YOGA & WELLNESS",
              desc: "Balance your body and mind with guided mobility and recovery poses.",
              img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
              href: "#yoga",
              icon: <FaSpa size={26} className="text-yellow-500" />,
            },
          ].map((card) => (
            <div
              key={card.title}
              className="group overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 transition hover:border-yellow-500/50"
            >
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={card.img}
                  alt={card.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3">
                  {card.icon}
                  <h3 className="text-base font-extrabold text-white">
                    {card.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-gray-400">{card.desc}</p>
                <a
                  href={card.href}
                  className="mt-5 inline-block text-xs font-bold uppercase tracking-wider text-yellow-500 hover:text-yellow-400"
                >
                  Learn More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AssessmentForm onGenerate={handleGenerate} isGenerating={isGenerating} />

      {/* SAVE PROTOCOL ACTION BAR */}
      <div className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-4 rounded-xl border border-yellow-500/25 bg-zinc-950 px-6 py-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-bold text-white">
              Current Active Protocol: {plan.workouts.length}-Day Split ({userProfile.level.toUpperCase()}) • {plan.calories} kcal / {plan.proteinGrams}g protein
            </p>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                planSource === "ai"
                  ? "bg-emerald-500/20 text-emerald-400"
                  : planSource === "fallback"
                  ? "bg-amber-500/20 text-amber-400"
                  : "bg-zinc-800 text-gray-400"
              }`}
            >
              {planSource === "ai"
                ? "Live Gemini AI"
                : planSource === "fallback"
                ? "Offline Fallback"
                : "Sample Plan"}
            </span>
          </div>
          {saveStatus && <p className="mt-1 text-xs text-yellow-500">{saveStatus}</p>}
        </div>
        <button
          onClick={handleSaveProtocol}
          className="flex items-center gap-2 rounded-lg bg-yellow-500 px-4 py-2 text-xs font-bold text-black transition hover:bg-yellow-400"
        >
          <FaBookmark />
          <span>{authUser ? "Save Protocol" : "Login to Save"}</span>
        </button>
      </div>

      <WorkoutPlanner workouts={plan.workouts} />
      <DietPlanner
        meals={plan.meals}
        calories={plan.calories}
        proteinGrams={plan.proteinGrams}
      />
      <YogaCoach poses={plan.yoga} />
      <FitnessDashboard
        user={userProfile}
        calories={plan.calories}
        proteinGrams={plan.proteinGrams}
      />
      <Testimonials />
      <Pricing />
      <AIChatDrawer
        goal={userProfile.goal}
        dietPreference={userProfile.dietPreference}
      />
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        user={authUser}
        token={authToken}
        onAuthSuccess={handleAuthSuccess}
        onLogout={handleLogout}
        onLoadSavedPlan={(loadedAssessment, loadedPlan) => {
          setUserProfile(loadedAssessment);
          setPlan(loadedPlan);
          setPlanSource("ai");
        }}
      />
      <Footer />
    </main>
  );
}