"use client";

import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "AI Assessment", href: "#assessment" },
  { label: "Workouts", href: "#workouts" },
  { label: "Nutrition", href: "#diet" },
  { label: "Yoga", href: "#yoga" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Pricing", href: "#pricing" },
];

interface NavbarProps {
  user: { name: string; email: string } | null;
  onOpenAuth: () => void;
}

export default function Navbar({ user, onOpenAuth }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-yellow-500/20 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="text-xl font-extrabold tracking-wider text-yellow-500">
          FITMIND AI
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-300 transition hover:text-yellow-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={onOpenAuth}
            className="flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-bold text-white transition hover:border-yellow-500 hover:text-yellow-400"
          >
            <FaUserCircle className="text-base text-yellow-500" />
            <span>{user ? `${user.name.split(" ")[0]} • Plans` : "Member Login"}</span>
          </button>

          <a
            href="#assessment"
            className="rounded-lg bg-yellow-500 px-4 py-2 text-xs font-bold text-black transition hover:bg-yellow-400"
          >
            Get AI Plan
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-2xl text-yellow-500 md:hidden"
          aria-label="Toggle Menu"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-yellow-500/20 bg-zinc-950 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-gray-300 hover:text-yellow-400"
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={() => {
                setOpen(false);
                onOpenAuth();
              }}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 py-2.5 text-xs font-bold text-white"
            >
              <FaUserCircle className="text-base text-yellow-500" />
              <span>{user ? `${user.name.split(" ")[0]} • Saved Plans` : "Member Login"}</span>
            </button>

            <a
              href="#assessment"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-yellow-500 py-2.5 text-center text-xs font-bold text-black"
            >
              Get AI Plan
            </a>
          </div>
        </div>
      )}
    </header>
  );
}