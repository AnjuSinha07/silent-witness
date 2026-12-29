
"use client";

import { useEffect } from "react";
import { LogOut } from "lucide-react";

export default function QuickExit() {
  useEffect(() => {
    let lastEscape = 0;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      const now = Date.now();

      if (now - lastEscape < 800) {
        window.location.replace("https://www.google.com/");
      } else {
        lastEscape = now;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleExit = () => {
    window.location.replace("https://www.google.com/");
  };

  return (
    <button
      type="button"
      onClick={handleExit}
      className="flex items-center gap-2 rounded-lg border border-[#A0B49B]/40 bg-[#263B50] px-3 py-3 text-xs font-semibold text-[#F1F5F2] transition hover:border-[#A0B49B] hover:bg-[#526F70] sm:px-4"
      aria-label="Quick exit to Google"
      title="Quick Exit"
    >
      <LogOut size={15} />
      <span>Quick Exit</span>
    </button>
  );
}
