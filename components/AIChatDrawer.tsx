"use client";

import { useState } from "react";
import { FaRobot, FaPaperPlane, FaTimes } from "react-icons/fa";

interface Props {
  goal: string;
  dietPreference: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function AIChatDrawer({ goal, dietPreference }: Props) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    {
      role: "ai",
      text: "Hey! I'm your FitMind AI Coach. Ask me anything about workouts, exercise swaps, form, or nutrition.",
    },
  ]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, goal, dietPreference }),
      });
      const data = await res.json();

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: "ai",
            text: `Backend Error (${res.status}): ${data.detail || "Unknown FastAPI error"}`,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "ai", text: data.reply },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: `Cannot connect to FastAPI on ${API_URL} — check your backend server.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-yellow-500 px-5 py-3.5 font-bold text-black shadow-xl shadow-yellow-500/20 transition hover:bg-yellow-400"
      >
        <FaRobot className="text-lg" />
        <span>Ask AI Coach</span>
      </button>

      {open && (
        <div className="fixed bottom-22 right-6 z-50 flex h-110 w-80 flex-col overflow-hidden rounded-2xl border border-yellow-500/30 bg-zinc-950 shadow-2xl sm:w-96">
          <div className="flex items-center justify-between border-b border-zinc-800 bg-black px-4 py-3">
            <div className="flex items-center gap-2">
              <FaRobot className="text-yellow-500" />
              <span className="text-sm font-bold text-white">FitMind AI Live Coach</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-zinc-400 hover:text-white">
              <FaTimes />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl px-3.5 py-2.5 whitespace-pre-line ${
                  m.role === "user"
                    ? "ml-8 bg-yellow-500 font-medium text-black"
                    : "mr-8 border border-zinc-800 bg-zinc-900 text-zinc-200"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && <p className="text-xs text-yellow-500">Coach is typing...</p>}
          </div>

          <form onSubmit={sendMessage} className="flex border-t border-zinc-800 bg-black p-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about workouts or diet..."
              className="flex-1 bg-transparent px-3 text-sm text-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-yellow-500 p-2.5 text-black hover:bg-yellow-400 disabled:opacity-50"
            >
              <FaPaperPlane />
            </button>
          </form>
        </div>
      )}
    </>
  );
}