
"use client";

import { useEffect, useState } from "react";

export default function LightingEffect() {
  const [position, setPosition] = useState({
    x: 50,
    y: 35,
  });

  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const pointer = window.matchMedia("(pointer: fine)");
    const motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!pointer.matches || motion.matches) return;

    setEnabled(true);

    const handlePointerMove = (event: PointerEvent) => {
      setPosition({
        x: (event.clientX / window.innerWidth) * 100,
        y: (event.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {enabled && (
        <div
          className="flashlight-glow"
          style={{
            background: `radial-gradient(
              circle 250px at ${position.x}% ${position.y}%,
              rgba(82, 111, 112, 0.15) 0%,
              rgba(82, 111, 112, 0.07) 40%,
              transparent 75%
            )`,
          }}
        />
      )}
    </div>
  );
}
