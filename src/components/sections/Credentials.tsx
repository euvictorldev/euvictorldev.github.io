import Backdrop from "../Backdrop";
import { useState } from "react";
import { books, certifications, portswigger, tryhackme } from "@/data/profile";
import { useLang } from "@/lib/i18n";
import { scramble, useSeenOnce } from "@/lib/motion";
import { SectionHead, Sub } from "../ui";

function PortSwigger() {
  const { t } = useLang();
  const [ref, seen] = useSeenOnce<HTMLDivElement>(0.5);
  const done = portswigger.tiers.reduce((n, x) => n + x.completed, 0);
  const pct = Math.round((done / portswigger.totalLabs) * 100);
  return (
    <div ref={ref} className={seen ? "card ps go" : "card ps"}>
      <div className="ps-top">
        <span>PortSwigger Web Security Academy</span>
        <span className="mono">{portswigger.completedDate}</span>
      </div>
      <div className="ps-lvl">
        <b>{portswigger.level}</b>
        <span>
          {done}/{portswigger.totalLabs} {t.labs} · {pct}% · rank #{portswigger.rank}
        </span>
      </div>
      {portswigger.tiers.map((x) => (
        <div className="tier" key={x.name}>
          <span>{x.name}</span>
          <span className="tr" aria-hidden>
            <i style={{ width: `${(x.completed / x.total) * 100}%` }} />
          </span>
          <span className="v">
            {x.completed}/{x.total}
          </span>
        </div>
      ))}
    </div>
  );
}

function TryHackMe() {
  const { t } = useLang();
  return (
    <div className="card thm">
      <div className="seal">
        <svg viewBox="0 0 132 132" aria-hidden>
          <g className="ring">
            <circle cx="66" cy="66" r="62" fill="none" stroke="var(--ln2)" />
            <circle cx="66" cy="66" r="62" fill="none" stroke="var(--pu)" strokeWidth="3" strokeDasharray="7.8 381.8" />
            <circle cx="66" cy="66" r="54" fill="none" stroke="var(--ln2)" strokeDasharray="2 5" />
          </g>
        </svg>
        <div>
          <b>top {tryhackme.top}</b>
          <small>TryHackMe</small>
        </div>
      </div>
      <span className="mono thm-h">
        {tryhackme.handle} · {tryhackme.rank}
      </span>
      <dl>
        <dt>{t.globalRank}</dt>
        <dd>#{tryhackme.globalRank.toLocaleString("en-US")}</dd>
        <dt>{t.badges}</dt>
        <dd>{tryhackme.badges}</dd>
      </dl>
    </div>
  );
}

function Certificates() {
  const { t } = useLang();
  return (
    <div className="certs">
      {certifications.map((c) => {
        const id = c.href?.match(/verificar\/([^/]+)/)?.[1];
        const body = (
          <>
            <span className="is">{c.issuer}</span>
            <h4>{c.name}</h4>
            <div className="vf">
              {c.href ? (
                <>
                  <span>
                    id <code className="cert-id">{id ?? "↗"}</code>
                  </span>
                  <span>{t.verify}</span>
                </>
              ) : (
                <span>{c.note ?? t.diploma}</span>
              )}
            </div>
          </>
        );
        if (!c.href) return <div key={c.name} className="cert">{body}</div>;
        const hit = (e: { currentTarget: HTMLElement }) =>
          scramble(e.currentTarget.querySelector<HTMLElement>(".cert-id"));
        return (
          <a key={c.name} className="cert" href={c.href} target="_blank" rel="noopener noreferrer" onMouseEnter={hit} onFocus={hit}>
            {body}
          </a>
        );
      })}
    </div>
  );
}

function Shelf() {
  const { t } = useLang();
  const [cur, setCur] = useState(0);
  const b = books[cur];
  return (
    <div className="bk">
      <div className="shelf">
        {books.map((x, i) => (
          <button
            key={x.short}
            type="button"
            className={i === cur ? "book on" : "book"}
            aria-label={x.title}
            aria-pressed={i === cur}
            onMouseEnter={() => setCur(i)}
            onFocus={() => setCur(i)}
            onClick={() => setCur(i)}
          >
            <span className="sp">{x.short}</span>
            <span className="st">{x.status ? t.read : ""}</span>
          </button>
        ))}
      </div>
      <p className="bkinfo" aria-live="polite">
        <b>{b.title}</b>
        {b.short}
        {b.status ? ` · ${t.read}` : ""}
      </p>
    </div>
  );
}

export default function Credentials() {
  const { t } = useLang();
  return (
    <section className="sec" id="creds">
      <Backdrop kind="seal" />
      <div className="wrap">
        <SectionHead path={t.pathCreds} title={t.hCreds} />

        <Sub label={t.practice} count={2} />
        <div className="prac">
          <PortSwigger />
          <TryHackMe />
        </div>

        <Sub label={t.certs} count={certifications.length} />
        <Certificates />

        <Sub label={t.shelf} count={books.length} />
        <Shelf />
      </div>
    </section>
  );
}
