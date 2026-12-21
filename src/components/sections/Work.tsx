import Backdrop from "../Backdrop";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { byTier, type Project } from "@/data/projects";
import { formatPeriod, useLang } from "@/lib/i18n";
import { scramble, scrambleHold } from "@/lib/motion";
import ProjectMedia from "../ProjectMedia";
import { SectionHead, Sub, Tags } from "../ui";

const featured = byTier("featured");
const products = byTier("product");
const rest = byTier("index");
const total = featured.length + products.length + rest.length;

function useCopy(p: Project) {
  const { lang } = useLang();
  return lang === "pt" ? p.pt : { summary: p.summary, bullets: p.bullets };
}

function Details({ p }: { p: Project }) {
  const { t } = useLang();
  const { bullets } = useCopy(p);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="more" aria-expanded={open} aria-controls={`b-${p.id}`} onClick={() => setOpen(!open)}>
        <span className="pl" aria-hidden />
        {t.details}
      </button>
      <ul className={open ? "bul open" : "bul"} id={`b-${p.id}`}>
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </>
  );
}

function Showcase({ p, flip }: { p: Project; flip: boolean }) {
  const { lang } = useLang();
  const { summary } = useCopy(p);
  const name = useRef<HTMLHeadingElement>(null);
  const card = useRef<HTMLElement>(null);

  // Names flagged in the data start as scrambled glyphs (set before the
  // first paint) and resolve once the name itself is on screen.
  useLayoutEffect(() => {
    if (p.scramble) scrambleHold(name.current);
  }, [p.scramble]);

  useEffect(() => {
    const el = name.current;
    if (!p.scramble || !el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          scramble(el);
          io.disconnect();
        }
      },
      { threshold: 1, rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [p.scramble]);

  return (
    <article
      ref={card}
      className={flip ? "pj rev" : "pj"}
      id={`p-${p.id}`}
      onMouseEnter={p.scramble ? () => scramble(name.current) : undefined}
    >
      <div className="pj-media">{p.media && <ProjectMedia media={p.media} name={p.name} label={p.id} />}</div>
      <div>
        <span className="per">{formatPeriod(p.period, lang)}</span>
        <h3 ref={name} className="h3">
          {p.name}
        </h3>
        <p className="rl">{p.role}</p>
        <p className="sm">{summary}</p>
        <Tags items={p.stack} />
        <Details p={p} />
      </div>
    </article>
  );
}

function Product({ p }: { p: Project }) {
  const { lang } = useLang();
  const { summary } = useCopy(p);
  const wide = p.media?.frame === "browser";
  return (
    <article className={wide ? "ic wide" : "ic"} id={`p-${p.id}`}>
      <div className="ic-im">
        {p.media?.kind === "image" && <img src={p.media.src} alt={p.name} loading="lazy" decoding="async" />}
      </div>
      <div>
        <span className="per">
          {formatPeriod(p.period, lang)} · {p.role}
        </span>
        <h3 className="h4">{p.name}</h3>
        <p>{summary}</p>
        <Tags items={p.stack} />
        <Details p={p} />
      </div>
    </article>
  );
}

function Row({ p }: { p: Project }) {
  const { lang } = useLang();
  const { summary, bullets } = useCopy(p);
  const [open, setOpen] = useState(false);
  return (
    <li id={`p-${p.id}`}>
      <button type="button" className="ix" aria-expanded={open} aria-controls={`x-${p.id}`} onClick={() => setOpen(!open)}>
        <span className="per">{formatPeriod(p.period, lang)}</span>
        <strong>{p.name}</strong>
        <span className="sm">{summary}</span>
        <span className="pl" aria-hidden>
          +
        </span>
      </button>
      <div className={open ? "bulw open" : "bulw"} id={`x-${p.id}`}>
        <p className="rl">{p.role}</p>
        <ul>
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <Tags items={p.stack} />
      </div>
    </li>
  );
}

export default function Work() {
  const { t } = useLang();
  return (
    <section className="sec" id="work">
      <Backdrop kind="blueprint" />
      <div className="wrap">
        <SectionHead path={t.pathWork} title={t.hWork} extra={String(total)} />

        <Sub label={t.featured} count={featured.length} />
        <div className="show">
          {featured.map((p, i) => (
            <Showcase key={p.id} p={p} flip={i % 2 === 1} />
          ))}
        </div>

        <Sub label={t.products} count={products.length} />
        <div className="icons">
          {products.map((p) => (
            <Product key={p.id} p={p} />
          ))}
        </div>

        <Sub label={t.moreProjects} count={rest.length} />
        <ul className="idx">
          {rest.map((p) => (
            <Row key={p.id} p={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}
