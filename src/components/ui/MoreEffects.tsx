"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function MoreEffects() {
  const path = usePathname();

  useEffect(() => {
    if (path !== "/") return; // homepage only, so the report form stays calm
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const undo: (() => void)[] = [];
    const on = (t: EventTarget, type: string, fn: (e: any) => void) => {
      t.addEventListener(type, fn, { passive: true });
      undo.push(() => t.removeEventListener(type, fn));
    };
    const add = (css: string) => {
      const d = document.createElement("div");
      d.style.cssText = css + ";pointer-events:none";
      d.setAttribute("aria-hidden", "true");
      document.body.appendChild(d);
      undo.push(() => d.remove());
      return d;
    };

    const start = () => {
      // 1. scroll progress bar
      const bar = add("position:fixed;top:0;left:0;height:3px;width:100%;z-index:9999;transform-origin:left;background:linear-gradient(90deg,#526F70,#A0B49B,#e8f0e4)");
      const progress = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      };
      on(window, "scroll", progress);
      progress();

      // 2. soft light following the mouse
      const glow = add("position:fixed;top:0;left:0;width:420px;height:420px;border-radius:50%;z-index:9998;mix-blend-mode:screen;opacity:0;background:radial-gradient(circle,rgba(160,180,155,.22),transparent 65%)");
      on(window, "pointermove", (e) => {
        glow.style.opacity = "1";
        glow.style.transform = `translate(${e.clientX - 210}px,${e.clientY - 210}px)`;
      });

      // 3. headline swings up in 3D
      const h1 = document.querySelector("h1");
      h1?.animate(
        [
          { opacity: 0, transform: "perspective(800px) rotateX(-70deg) translateY(60px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 1100, easing: "cubic-bezier(.2,.8,.2,1)" }
      );

      // find the cards by how they look, so your classes don't matter
      const cards = Array.from(document.querySelectorAll<HTMLElement>("main div, section div, article")).filter((el) => {
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return parseFloat(s.borderTopLeftRadius) >= 10 && parseFloat(s.borderTopWidth) > 0 &&
          r.width > 220 && r.height > 150 && r.width < 700;
      });

      // 4. cards flip in as you scroll to them
      const seen = new IntersectionObserver((entries) => {
        entries.forEach((en, i) => {
          if (!en.isIntersecting) return;
          seen.unobserve(en.target);
          en.target.animate(
            [
              { opacity: 0, transform: "perspective(900px) rotateY(35deg) translateY(70px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 900, delay: i * 140, fill: "backwards", easing: "cubic-bezier(.2,.8,.2,1)" }
          );
        });
      }, { threshold: 0.2 });
      cards.forEach((c) => seen.observe(c));
      undo.push(() => seen.disconnect());

      // 5. cards tilt towards the mouse and light up
      cards.forEach((c) => {
        const old = c.style.cssText;
        c.style.transition = "transform .15s ease-out, box-shadow .3s";
        on(c, "pointermove", (e) => {
          const r = c.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          c.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 12}deg)`;
          c.style.boxShadow = `${-x * 30}px ${24 - y * 20}px 45px rgba(5,12,25,.45), 0 0 24px rgba(160,180,155,.25)`;
        });
        on(c, "pointerleave", () => {
          c.style.transform = "";
          c.style.boxShadow = "";
        });
        undo.push(() => (c.style.cssText = old));
      });

      // 6. buttons pull towards the mouse
      document.querySelectorAll<HTMLElement>("a, button").forEach((b) => {
        const bg = getComputedStyle(b).backgroundColor;
        if (bg === "rgba(0, 0, 0, 0)" || b.textContent?.includes("Quick Exit")) return;
        on(b, "pointermove", (e) => {
          const r = b.getBoundingClientRect();
          b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
        });
        on(b, "pointerleave", () => (b.style.translate = ""));
        undo.push(() => (b.style.translate = ""));
      });

      // 7. radar sweep on the campus map
      const label = Array.from(document.querySelectorAll<HTMLElement>("p, span, div"))
        .find((el) => el.textContent?.trim().toLowerCase() === "illustrative campus layout");
      let map = label?.parentElement;
      while (map && (map.offsetWidth < 400 || map.offsetHeight < 250)) map = map.parentElement;
      if (map) {
        const box = document.createElement("div");
        box.style.cssText = "position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit";
        const beam = document.createElement("div");
        beam.style.cssText = "position:absolute;left:50%;top:50%;width:900px;height:900px;margin:-450px;border-radius:50%;background:conic-gradient(rgba(160,180,155,.35),transparent 70deg)";
        box.appendChild(beam);
        if (getComputedStyle(map).position === "static") map.style.position = "relative";
        map.appendChild(box);
        beam.animate([{ transform: "rotate(360deg)" }, { transform: "rotate(0deg)" }], { duration: 4500, iterations: Infinity });
        undo.push(() => box.remove());
      }
    };

    // wait until the castle entrance (an iframe) has gone
    let timer = 0;
    const wait = () => {
      if (document.querySelector("iframe")) timer = window.setTimeout(wait, 400);
      else start();
    };
    timer = window.setTimeout(wait, 400);

    return () => {
      clearTimeout(timer);
      undo.forEach((f) => f());
    };
  }, [path]);

  return null;
}
