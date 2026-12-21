import { useEffect, useRef, useState } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789#$%&@";
const timers = new WeakMap<HTMLElement, number>();

/**
 * Scrambles an element's text and resolves it left to right.
 * Reads the final text from data-text so repeated runs never lock in garbage.
 */
export function scramble(el: HTMLElement | null) {
  if (!el || prefersReducedMotion()) return;
  const final = el.dataset.text ?? el.textContent ?? "";
  el.dataset.text = final;
  window.clearInterval(timers.get(el));
  let frame = 0;
  const id = window.setInterval(() => {
    frame += 1;
    el.textContent = [...final]
      .map((c, i) => (c === " " || i < frame / 2 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
      .join("");
    if (frame >= final.length * 2) {
      window.clearInterval(id);
      el.textContent = final;
    }
  }, 26);
  timers.set(el, id);
}

/** True once the element has entered the viewport (fires once). */
export function useSeenOnce<T extends Element>(threshold = 0.5) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen] as const;
}
