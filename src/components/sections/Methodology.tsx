import Backdrop from "../Backdrop";
import { useEffect, useRef, useState } from "react";
import { methodologies, type Methodology as M } from "@/data/methodology";
import { useLang } from "@/lib/i18n";
import { SectionHead } from "../ui";

/** One guide: its chapters light up in order, like a path being walked. */
function Guide({ m }: { m: M }) {
  const { lang, t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun((n) => n + 1);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="mc" onMouseEnter={() => setRun((n) => n + 1)}>
      <div className="mc-head">
        <span className="mono mc-path">{m.href.replace(/\/$/, "")}</span>
        <h3>
          <a href={m.href}>{m.title}</a>
        </h3>
        <p>{m.description[lang]}</p>
      </div>
      <div className="mc-links">
        <a href={m.href}>{t.readGuide}</a>
        {m.cheatsheet && <a href={m.cheatsheet}>cheatsheet →</a>}
      </div>
      <ol key={run} className={run ? "path run" : "path"}>
        {m.chapters.map((c, k) => (
          <li key={c} style={{ ["--k" as string]: k }}>
            <span>{c}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Methodology() {
  const { t } = useLang();
  return (
    <section className="sec" id="meth">
      <Backdrop kind="path" />
      <div className="wrap">
        <SectionHead path={t.pathMeth} title={t.hMeth} />
        {methodologies.map((m) => (
          <Guide key={m.slug} m={m} />
        ))}
        <a className="more-notes" href="/methodology/">
          {t.allNotes}
        </a>
      </div>
    </section>
  );
}
