import { useEffect, useRef, useState } from "react";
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

export default function Header() {
  const { lang, setLang, t } = useLang();
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const strip = useRef<HTMLElement>(null);

  const labels = [t.navVulns, t.navFind, t.navWork, t.navCreds, t.navStack, t.navMeth];

  // Hide while scrolling down, come back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 400);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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

  // On the mobile strip, keep the current section in view.
  useEffect(() => {
    const bar = strip.current;
    const link = bar?.querySelector<HTMLElement>("a.on");
    if (!bar || !link || bar.offsetParent === null) return;
    const left = link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2;
    bar.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  const links = SECTIONS.map((id, i) => (
    <a key={id} href={`#${id}`} className={active === id ? "on" : undefined} aria-current={active === id ? "true" : undefined}>
      {labels[i]}
    </a>
  ));

  return (
    <header className={hidden ? "top hide" : "top"}>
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
  );
}
