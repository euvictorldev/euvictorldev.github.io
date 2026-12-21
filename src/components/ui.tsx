import type { ReactNode } from "react";
import type { Severity } from "@/data/exploits";
import { sevClass } from "@/lib/vulns";
import { useSeenOnce } from "@/lib/motion";

/** Section title: a request line ("GET /path 200") above a plain heading. */
export function SectionHead({
  path,
  title,
  extra,
  lede,
}: {
  path: string;
  title: string;
  extra?: string;
  lede?: string;
}) {
  const [ref, seen] = useSeenOnce<HTMLSpanElement>(0.8);
  return (
    <>
      <div className="req">
        <span className="req-m">GET</span>
        <span>{path}</span>
        <span ref={ref} className={seen ? "req-st hit" : "req-st"}>
          200
        </span>
        {extra && <span>· {extra}</span>}
      </div>
      <h2 className="h2">{title}</h2>
      {lede && <p className="lede">{lede}</p>}
    </>
  );
}

export function Sub({ label, count }: { label: string; count?: number }) {
  return (
    <div className="sub">
      <span>{label}</span>
      {count !== undefined && <small>{count}</small>}
    </div>
  );
}

export function Chip({ severity, children }: { severity: Severity; children: ReactNode }) {
  return <span className={`chip ${sevClass(severity)}`}>{children}</span>;
}

export function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((x) => (
        <span key={x}>{x}</span>
      ))}
    </div>
  );
}
