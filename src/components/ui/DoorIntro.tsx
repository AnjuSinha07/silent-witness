"use client";

import { useEffect, useState } from "react";

// Castle entrance (public/entrance.html), shown once per browser tab.
export default function DoorIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("sw-entered"); } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    const done = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.data !== "sw-entered") return;
      try { sessionStorage.setItem("sw-entered", "1"); } catch {}
      setVisible(false);
    };
    window.addEventListener("message", done);
    return () => window.removeEventListener("message", done);
  }, []);

  if (!visible) return null;

  return (
    <iframe
      src="/entrance.html"
      title="Silent Witness entrance"
      onLoad={(e) => e.currentTarget.focus()}
      className="fixed inset-0 z-[100] h-full w-full border-0 bg-[#101C32]"
    />
  );
}