export default function Footer() {
  return (
    <footer className="border-t border-yellow-500/20 bg-black py-12 px-6 text-zinc-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div>
          <span className="text-xl font-extrabold tracking-wider text-yellow-500">
            FITMIND AI
          </span>
          <p className="mt-2 text-xs text-zinc-500">
            AI-Powered Workouts, Precision Nutrition &amp; Recovery Coaching.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm">
          <a href="#features" className="hover:text-yellow-400">Features</a>
          <a href="#assessment" className="hover:text-yellow-400">AI Assessment</a>
          <a href="#workouts" className="hover:text-yellow-400">Workouts</a>
          <a href="#diet" className="hover:text-yellow-400">Nutrition</a>
          <a href="#yoga" className="hover:text-yellow-400">Yoga</a>
          <a href="#pricing" className="hover:text-yellow-400">Pricing</a>
        </div>

        <p className="text-xs text-zinc-600">
          © 2026 FitMind AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}