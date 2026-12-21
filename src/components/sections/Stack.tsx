import Backdrop from "../Backdrop";
import { useState } from "react";
import { stack } from "@/data/profile";
import { projects } from "@/data/projects";
import { useLang } from "@/lib/i18n";
import { useCanHover } from "@/lib/motion";
import { SectionHead } from "../ui";

/** "Electron.js" and "Electron" are the same tool. */
const norm = (s: string) => s.toLowerCase().replace(/\.js$/, "").replace(/\s+/g, "");
const usedIn = (tech: string) => projects.filter((p) => p.stack.some((s) => norm(s) === norm(tech)));

export default function Stack() {
  const { t } = useLang();
  const canHover = useCanHover();
  const [cur, setCur] = useState<string | null>(null);
  const used = cur ? usedIn(cur) : [];

  return (
    <section className="sec" id="stack">
      <Backdrop kind="layers" />
      <div className="wrap">
        <SectionHead path={t.pathStack} title="Stack" lede={canHover ? t.ledeStack : t.ledeStackTouch} />

        <div className="stk">
          {stack.map((g) => (
            <div className="sg" key={g.group}>
              <span>{g.group}</span>
              <div className="tg">
                {g.items.map((x) =>
                  usedIn(x).length ? (
                    <button
                      key={x}
                      type="button"
                      className={cur === x ? "tgi on" : "tgi"}
                      aria-pressed={cur === x}
                      onMouseEnter={() => setCur(x)}
                      onFocus={() => setCur(x)}
                      onClick={() => setCur(x)}
                    >
                      {x}
                    </button>
                  ) : (
                    <span key={x} className="tgi">
                      {x}
                    </span>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="used" aria-live="polite">
          {cur ? (
            <>
              <b>{cur}</b> {t.usedIn}:{" "}
              {used.map((p, i) => (
                <span key={p.id}>
                  {i > 0 && ", "}
                  <a href={`#p-${p.id}`}>{p.name}</a>
                </span>
              ))}
            </>
          ) : (
            t.stackHint
          )}
        </p>
      </div>
    </section>
  );
}
