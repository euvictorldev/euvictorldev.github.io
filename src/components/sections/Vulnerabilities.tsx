import Backdrop from "../Backdrop";
import { useState } from "react";
import { findings, UNDISCLOSED } from "@/data/exploits";
import { useLang } from "@/lib/i18n";
import { useCanHover } from "@/lib/motion";
import { bySeverity, countBy, reports, sevClass, SEVERITIES, type Report } from "@/lib/vulns";
import { Chip, SectionHead } from "../ui";

/** What the chart and the list are pointing at right now. */
type Focus = { target: number; report?: string } | { severity: Report["severity"] } | null;

export default function Vulnerabilities() {
  const { t } = useLang();
  const [focus, setFocus] = useState<Focus>(null);
  const [open, setOpen] = useState<Set<number>>(new Set());
  const [tip, setTip] = useState<Report | null>(null);
  const canHover = useCanHover();

  const dups = reports.filter((r) => r.resolution === "Duplicate").length;

  const channels = [
    { name: "HackerOne", rows: reports.filter((r) => r.finding.platform === "HackerOne") },
    { name: "Bugcrowd", rows: reports.filter((r) => r.finding.platform === "Bugcrowd") },
    { name: "Intigriti", rows: reports.filter((r) => r.finding.platform === "Intigriti") },
    { name: t.coordinated, rows: reports.filter((r) => !r.finding.platform) },
  ].filter((c) => c.rows.length);

  const lit = (r: Report) => {
    if (!focus) return null;
    if ("severity" in focus) return r.severity === focus.severity;
    return r.targetIndex === focus.target;
  };

  const toggle = (i: number, force?: boolean) =>
    setOpen((s) => {
      const n = new Set(s);
      if (force ?? !n.has(i)) n.add(i);
      else n.delete(i);
      return n;
    });

  const enterCell = (r: Report) => {
    setFocus({ target: r.targetIndex, report: r.id });
    setTip(r);
  };
  const leave = () => {
    setFocus(null);
    setTip(null);
  };

  const label = (r: Report) => (r.label === UNDISCLOSED ? t.undisclosed : r.label);

  return (
    <section className="sec" id="vulns">
      <Backdrop kind="reticle" />
      <div className="wrap">
        <SectionHead path={t.pathVulns} title={t.hVulns} extra={`${reports.length} reports`} lede={t.ledeVulns} />

        <div className="viz">
          <div className="viz-rows" onMouseLeave={leave}>
            {channels.map((c) => (
              <div className="vr" key={c.name}>
                <div className="vr-nm">
                  {c.name}
                  <small>{[...new Set(c.rows.map((r) => r.finding.target))].join(", ")}</small>
                </div>
                <div className="cells">
                  {[...c.rows].sort(bySeverity).map((r) => {
                    const l = lit(r);
                    const on = focus && "report" in focus && focus.report === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        className={`cell ${sevClass(r.severity)}${r.resolution === "Duplicate" ? " dup" : ""}${l === false ? " dim" : ""}${on ? " on" : ""}`}
                        aria-label={`${r.finding.target}: ${t.sev[r.severity]} — ${label(r)}`}
                        onMouseEnter={() => enterCell(r)}
                        onFocus={() => enterCell(r)}
                        onBlur={leave}
                        onClick={() => {
                          toggle(r.targetIndex, true);
                          document
                            .getElementById(`v-${r.targetIndex}`)
                            ?.scrollIntoView({ behavior: "smooth", block: "center" });
                        }}
                      />
                    );
                  })}
                </div>
                <div className="vr-n">{c.rows.length}</div>
              </div>
            ))}
          </div>

          <div className="viz-side">
            <div className="big">
              {reports.length}
              <small>
                {t.across} {findings.length} {t.targets}
              </small>
            </div>
            <div className="sevl" onMouseLeave={() => setFocus(null)}>
              {SEVERITIES.map((s) => (
                <div key={s} onMouseEnter={() => setFocus({ severity: s })}>
                  <span className={`sq ${sevClass(s)}`} />
                  <span>{t.sevPlural[s]}</span>
                  <b>{countBy(s)}</b>
                </div>
              ))}
              {dups > 0 && (
                <div className="sevl-dup">
                  <span className="sq dup" />
                  <span>{t.duplicates}</span>
                  <b>{dups}</b>
                </div>
              )}
            </div>
          </div>

          <p className="tip">
            {tip ? (
              <>
                <b>{tip.finding.target}</b> · {t.sev[tip.severity]}{tip.resolution === "Duplicate" ? ` · ${t.res.Duplicate}` : ""} · {label(tip)}
              </>
            ) : (
              canHover ? t.vizHint : t.vizHintTouch
            )}
          </p>
        </div>

        <ul className="vlist" onMouseLeave={() => setFocus(null)}>
          {findings.map((f, i) => {
            const details = [...f.details].sort(bySeverity);
            const counts = SEVERITIES.map((s) => [s, details.filter((d) => d.severity === s).length] as const).filter(
              ([, n]) => n,
            );
            const isOpen = open.has(i);
            const hl = focus && "target" in focus && focus.target === i;
            return (
              <li key={f.target} id={`v-${i}`} className={hl ? "hl" : undefined} onMouseEnter={() => setFocus({ target: i })}>
                <button type="button" className="vh" aria-expanded={isOpen} aria-controls={`vd-${i}`} onClick={() => toggle(i)}>
                  <span className="vh-t">
                    <strong>{f.target}</strong>
                    <small>
                      {f.platform ? `${t.via} ${f.platform}` : t.coordinated} · {f.details.length}{" "}
                      {f.details.length > 1 ? t.reports : t.report}
                    </small>
                  </span>
                  <span className="vh-chips">
                    {counts.map(([s, n]) => (
                      <Chip key={s} severity={s}>
                        {n > 1 ? `${n}× ` : ""}
                        {t.sev[s]}
                      </Chip>
                    ))}
                  </span>
                  <span className="chev" aria-hidden>
                    ›
                  </span>
                </button>
                {f.href && (
                  <a className="lor" href={f.href}>
                    {f.hrefLabel} ↗
                  </a>
                )}
                <div className={isOpen ? "vd open" : "vd"} id={`vd-${i}`}>
                  <ol>
                    {details.map((d, j) => (
                      <li key={j}>
                        <span className={`sq ${sevClass(d.severity)}`} />
                        <span>
                          {d.label === UNDISCLOSED ? (
                            <>
                              <span className="red" aria-hidden />
                              <span className="sr">{t.undisclosed}</span>
                            </>
                          ) : (
                            d.label
                          )}
                        </span>
                        <span className={d.resolution === "Unresolved" ? "res open" : d.resolution === "Duplicate" ? "res dup" : "res"}>{t.res[d.resolution]}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
