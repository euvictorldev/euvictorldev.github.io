import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";

const SECTIONS = ["vulns", "find", "work", "creds", "stack", "meth"] as const;

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("pixo-theme", next);
  } catch {
    /* storage unavailable */
  }
}

/**
 * The top header lives in the hero. Once the hero is left, it slides away
 * and the section index comes back as a dock at the bottom of the screen,
 * with a block that slides to the section being read.
 */
export default function Header() {
  const { lang, setLang, t } = useLang();
  const [past, setPast] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const strip = useRef<HTMLElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const dockNav = useRef<HTMLElement>(null);

  // While hidden, the dock is out of the tab order too.
  useEffect(() => {
    dockNav.current?.toggleAttribute("inert", !past);
  }, [past]);

  const labels = [t.navVulns, t.navFind, t.navWork, t.navCreds, t.navStack, t.navMeth];

  // Past the hero: header out, dock in.
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 0), {
      rootMargin: "-80px 0px 0px 0px",
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  // Highlight the section in the middle of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Slide the dock's block under the active link, and keep it in view
  // when the dock scrolls (small screens). Same for the mobile strip.
  useLayoutEffect(() => {
    const place = () => {
      const bar = dock.current;
      const m = mark.current;
      const link = bar?.querySelector<HTMLElement>(`a[data-id="${active}"]`);
      if (!bar || !m) return;
      if (!link) {
        m.style.opacity = "0";
        return;
      }
      m.style.opacity = "1";
      m.style.width = `${link.offsetWidth}px`;
      m.style.transform = `translateX(${link.offsetLeft}px)`;
      bar.scrollTo({ left: link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2, behavior: "smooth" });
    };
    place();
    const s = strip.current;
    const sl = s?.querySelector<HTMLElement>("a.on");
    if (s && sl && s.offsetParent !== null) {
      s.scrollTo({ left: sl.offsetLeft - (s.clientWidth - sl.offsetWidth) / 2, behavior: "smooth" });
    }
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active, lang]);

  // Which edges of the dock hide more links.
  useEffect(() => {
    const bar = dock.current;
    if (!bar) return;
    const edges = () => {
      const max = bar.scrollWidth - bar.clientWidth;
      bar.classList.toggle("fl", bar.scrollLeft > 2);
      bar.classList.toggle("fr", bar.scrollLeft < max - 2);
    };
    edges();
    bar.addEventListener("scroll", edges, { passive: true });
    window.addEventListener("resize", edges);
    return () => {
      bar.removeEventListener("scroll", edges);
      window.removeEventListener("resize", edges);
    };
  }, [lang]);

  const links = SECTIONS.map((id, i) => (
    <a key={id} href={`#${id}`} className={active === id ? "on" : undefined} aria-current={active === id ? "true" : undefined}>
      {labels[i]}
    </a>
  ));

  return (
    <>
      <header className={past ? "top hide" : "top"}>
        <div className="wrap top-in">
          <a className="logo" href="#top" aria-label="pixo">
            pixo<span aria-hidden>_</span>
          </a>

          <nav className="nav" aria-label="Main">
            {links}
          </nav>

          <div className="ctl">
            <div className="seg" role="group" aria-label={t.language}>
              {(["pt", "en"] as const).map((l) => (
                <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button type="button" className="ico" aria-label={t.theme} onClick={toggleTheme}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z" />
              </svg>
            </button>
          </div>
        </div>
        <nav className="nav-m" aria-label="Main" ref={strip}>
          <div className="wrap nav-m-in">{links}</div>
        </nav>
      </header>

      <nav className={past ? "dock on" : "dock"} aria-label={t.sections} aria-hidden={!past} ref={dockNav}>
        <a className="dock-top" href="#top" aria-label={t.backToTop.replace(/\s*↑/, "")}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </a>
        <div className="dock-in" ref={dock}>
          <span className="dock-mark" ref={mark} aria-hidden />
          {SECTIONS.map((id, i) => (
            <a key={id} href={`#${id}`} data-id={id} className={active === id ? "on" : undefined} aria-current={active === id ? "true" : undefined}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              {labels[i]}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
