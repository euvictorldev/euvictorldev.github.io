import { useEffect, useRef, useState } from "react";
import type { Media } from "@/data/projects";

/** Shows project media as-is: no filters, videos autoplay muted once on screen. */
export default function ProjectMedia({ media, name, label }: { media: Media; name: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);

  // Only load and play video once it is actually on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible((v) => v || entry.isIntersecting);
        if (entry.isIntersecting) void el.play().catch(() => undefined);
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Sources appear after the first intersection; make the element pick them up.
  useEffect(() => {
    const el = ref.current;
    if (!el || !visible) return;
    el.load();
    void el.play().catch(() => undefined);
  }, [visible]);

  const inner =
    media.kind === "image" ? (
      <img src={media.src} alt={name} loading="lazy" decoding="async" />
    ) : (
      <video
        ref={ref}
        poster={media.poster}
        muted
        loop
        playsInline
        autoPlay
        preload="none"
        aria-label={name}
        style={media.zoom ? { transform: `scale(${media.zoom})` } : undefined}
      >
        {visible && <source src={media.webm} type="video/webm" />}
        {visible && <source src={media.mp4} type="video/mp4" />}
      </video>
    );

  if (media.frame === "browser") {
    return (
      <div className="frame">
        <div className="chrome" aria-hidden>
          <i />
          <i />
          <i />
          <span>{label}</span>
        </div>
        <div className="frame-in">{inner}</div>
      </div>
    );
  }

  const portrait = media.kind === "image" && media.aspect === "portrait";
  return <div className={portrait ? "frame portrait" : "frame art"}>{inner}</div>;
}
