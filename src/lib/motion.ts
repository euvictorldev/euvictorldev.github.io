import { useEffect, useRef, useState } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789#$%&@";
const running = new WeakSet<HTMLElement>();
const held = new WeakMap<HTMLElement, { layer: HTMLSpanElement; final: string }>();

const noise = (text: string) =>
  [...text].map((c) => (c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join("");

/** One line of text? Then the glyph layer must never wrap (see .scr-1). */
function singleLine(el: HTMLElement) {
  if (el.getClientRects().length > 1) return false;
  const lh = parseFloat(getComputedStyle(el).lineHeight) || parseFloat(getComputedStyle(el).fontSize) * 1.3;
  return el.getBoundingClientRect().height < lh * 1.5;
}

function makeLayer(el: HTMLElement) {
  el.classList.toggle("scr-1", singleLine(el));
  const layer = document.createElement("span");
  layer.className = "scr-layer";
  layer.setAttribute("aria-hidden", "true");
  el.classList.add("scr-on");
  el.appendChild(layer);
  return layer;
}

/**
 * Shows an element already scrambled (still glyphs) until scramble() is
 * called on it, so the real word is never seen before the effect runs.
 */
export function scrambleHold(el: HTMLElement | null) {
  if (!el || held.has(el) || running.has(el) || prefersReducedMotion()) return;
  const final = el.textContent ?? "";
  if (!final.trim()) return;
  const layer = makeLayer(el);
  layer.textContent = noise(final);
  held.set(el, { layer, final });
}

/**
 * Scrambles an element's text and resolves it left to right.
 *
 * The real text never changes: it stays in place (invisible) and holds the
 * layout, while the scrambled glyphs are drawn on a layer on top. So the
 * element keeps its exact size and nothing around it moves. A run that is
 * already going is not restarted.
 */
export function scramble(el: HTMLElement | null) {
  if (!el || running.has(el) || prefersReducedMotion()) return;
  const h = held.get(el);
  held.delete(el);
  const final = h ? h.final : el.textContent ?? "";
  if (!final.trim()) return;

  const layer = h ? h.layer : makeLayer(el);
  running.add(el);

  const total = final.length * 3;
  // Short words still get time to be seen: at least ~1.2s overall.
  const step = Math.max(40, Math.round(1200 / total));
  let frame = 0;
  const id = window.setInterval(() => {
    frame += 1;
    layer.textContent = [...final]
      .map((c, i) => (c === " " || i < frame / 3 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
      .join("");
    if (frame >= total || !el.isConnected) {
      window.clearInterval(id);
      layer.remove();
      el.classList.remove("scr-on", "scr-1");
      running.delete(el);
    }
  }, step);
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

/** True when the main pointer can hover (a mouse); false on touch screens. */
export function useCanHover() {
  const q = "(hover: hover) and (pointer: fine)";
  const [can, setCan] = useState(() => typeof window === "undefined" || window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setCan(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return can;
}
