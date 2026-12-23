import Backdrop from "../Backdrop";
import { links, platforms } from "@/data/profile";
import { useLang } from "@/lib/i18n";
import { bySeverity, reportsOn, sevClass } from "@/lib/vulns";
import { scramble } from "@/lib/motion";
import { SectionHead, Sub } from "../ui";

const ICONS: Record<string, string> = {
  GitHub:
    "M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z",
  LinkedIn:
    "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z",
  X: "M17.8 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.6-6 6.6H1.3l7.7-8.8L.9 2.5h6.8l4.7 6.1zm-1.2 17h1.8L6.7 4.4H4.8z",
};

export default function FindMe() {
  const { t } = useLang();

  return (
    <section className="sec" id="find">
      <Backdrop kind="graph" />
      <div className="wrap">
        <SectionHead path={t.pathFind} title={t.hFind} />

        <Sub label={t.platforms} count={platforms.length} />
        <div className="plats">
          {platforms.map((p) => {
            const rs = [...reportsOn(p.name)].sort(bySeverity);
            const targets = [...new Set(rs.map((r) => r.finding.target))].join(", ");
            const hit = (e: { currentTarget: HTMLElement }) =>
              scramble(e.currentTarget.querySelector<HTMLElement>(".badge-hn"));
            return (
              <a key={p.name} className="badge" href={p.href} target="_blank" rel="noopener noreferrer" onMouseEnter={hit} onFocus={hit}>
                <div className="badge-hd">
                  <b>{p.name}</b>
                  <span aria-hidden>↗</span>
                </div>
                <div className="badge-hn">@{p.handle}</div>
                <div className="badge-cnt">
                  {rs.length ? (
                    <>
                      <b>{String(rs.length).padStart(2, "0")}</b> {t.reports} · {targets}
                    </>
                  ) : (
                    t.activeProfile
                  )}
                </div>
                <div className="strip" aria-hidden>
                  {rs.length
                    ? rs.map((r, i) => (
                        <span key={r.id} className={`sq ${sevClass(r.severity)}${r.resolution === "Duplicate" ? " dup" : ""}`} style={{ transitionDelay: `${i * 70}ms` }} />
                      ))
                    : [0, 1, 2].map((i) => <span key={i} className="sq e" />)}
                </div>
                <div className="badge-ft">
                  <span>{p.href.replace(/^https:\/\/(app\.)?/, "")}</span>
                  <span>{t.viewProfile} →</span>
                </div>
              </a>
            );
          })}
        </div>

        <Sub label={t.social} count={links.length} />
        <ul className="socials">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d={ICONS[l.label]} />
                </svg>
                <span>
                  {l.label}
                  <small>{l.handle}</small>
                </span>
                <span className="ar" aria-hidden>
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
