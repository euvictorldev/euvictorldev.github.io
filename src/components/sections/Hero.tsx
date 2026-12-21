import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { UNDISCLOSED } from "@/data/exploits";
import { useLang } from "@/lib/i18n";
import { countBy, reports, sevClass } from "@/lib/vulns";
import { prefersReducedMotion, scramble } from "@/lib/motion";

const CYCLE_MS = 7000;
const shown = reports.filter((r) => r.label !== UNDISCLOSED);

function Title({ label, highlight }: { label: string; highlight?: string }) {
  const i = highlight ? label.indexOf(highlight) : -1;
  if (i < 0) return <>{label}</>;
  return (
    <>
      {label.slice(0, i)}
      <mark className="lit">{highlight}</mark>
      {label.slice(i + highlight!.length)}
    </>
  );
}

function ReportCard() {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const target = useRef<HTMLElement>(null);
  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setTimeout(() => setI((n) => (n + 1) % shown.length), CYCLE_MS);
    return () => window.clearTimeout(id);
  }, [i, paused, reduced]);

  // Before paint, so the new target never shows unscrambled for a frame.
  useLayoutEffect(() => {
    scramble(target.current);
  }, [i]);

  const r = shown[i];

  return (
    <div className="stackc">
      <article
        className="rep"
        aria-roledescription="carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="rep-bar">
          <span>
            {t.report} {String(i + 1).padStart(2, "0")}/{shown.length}
          </span>
          <span className={`chip ${sevClass(r.severity)}`}>{t.sev[r.severity]}</span>
        </div>
        <div className="rep-body" aria-live="polite">
          <div key={r.id} className="fade rep-inner">
            <dl className="kv">
              <dt>target</dt>
              <dd>
                <b ref={target}>{r.finding.target}</b>
              </dd>
              <dt>{t.via}</dt>
              <dd>{r.finding.platform ?? t.coordinated}</dd>
              <dt>status</dt>
              <dd>{t.res[r.resolution]}</dd>
            </dl>
            <p className="rep-ttl">
              <Title label={r.label} highlight={r.highlight} />
            </p>
          </div>
        </div>
        <div className="rep-ft">
          <div className="dots">
            {shown.map((x, n) => (
              <button
                key={x.id}
                type="button"
                aria-label={`${n + 1}: ${x.finding.target}`}
                aria-current={n === i}
                onClick={() => setI(n)}
              >
                <i />
              </button>
            ))}
          </div>
          {!reduced && <span key={`${i}-${paused}`} className={paused ? "prog" : "prog run"} />}
        </div>
      </article>
    </div>
  );
}

export default function Hero() {
  const { lang, t } = useLang();
  return (
    <section className="hero" id="top">
      <div className="wrap hero-in">
        <div>
          <div className="who">
            <span className="dot" aria-hidden />
            <span>
              @{profile.handle} · {t.available}
            </span>
          </div>
          <h1 className="h1">{profile.name}</h1>
          <p className="role">{profile.title}</p>
          <p className="tagline">{profile.tagline[lang]}</p>
          <div className="cta">
            <a className="btn pri" href="#vulns">
              {t.ctaVulns}
              <span className="ar" aria-hidden>
                →
              </span>
            </a>
            <a className="btn sec" href="#find">
              {t.ctaFind}
              <span className="ar" aria-hidden>
                →
              </span>
            </a>
          </div>
          <div className="hstats">
            <div>
              <b>{reports.length}</b>
              {t.reports}
            </div>
            <div>
              <b>{countBy("CRITICAL")}</b>
              {t.critical}
            </div>
          </div>
        </div>
        <ReportCard />
      </div>
    </section>
  );
}
