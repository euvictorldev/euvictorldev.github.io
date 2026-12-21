import { links, profile } from "@/data/profile";
import { useLang } from "@/lib/i18n";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <span className="mono">
          {profile.handle}_ · {profile.name} · {new Date().getFullYear()}
        </span>
        <div>
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
          <a href="#top">{t.backToTop}</a>
        </div>
      </div>
    </footer>
  );
}
