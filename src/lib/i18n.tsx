import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "pt" | "en";

const strings = {
  pt: {
    available: "disponível",
    ctaVulns: "Ver vulnerabilidades",
    ctaFind: "Onde me encontrar",
    reports: "reports",
    report: "report",
    critical: "críticas",
    sections: "Seções",
    navVulns: "Vulnerabilidades",
    navFind: "Encontrar",
    navWork: "Projetos",
    navCreds: "Formação",
    navStack: "Stack",
    navMeth: "Metodologia",
    pathVulns: "/vulnerabilidades",
    pathFind: "/onde-me-encontrar",
    pathWork: "/projetos",
    pathCreds: "/formacao",
    pathStack: "/stack",
    pathMeth: "/metodologia",
    hVulns: "Vulnerabilidades",
    hFind: "Onde me encontrar",
    hWork: "Projetos",
    hCreds: "Formação",
    hMeth: "Metodologia",
    ledeVulns: "Reports feitos por divulgação responsável. Clique em um alvo para ver os achados.",
    across: "reports em",
    targets: "alvos",
    vizHint: "Passe o mouse num quadrado para ver o achado.",
    duplicates: "duplicados (listrados)",
    vizHintTouch: "Toque num quadrado para ver o achado.",
    platforms: "Plataformas de bug bounty",
    social: "Redes",
    featured: "Em destaque",
    products: "Produtos",
    moreProjects: "Outros projetos",
    practice: "Prática",
    certs: "Certificações",
    shelf: "Estante",
    verify: "verificar ↗",
    diploma: "diploma técnico",
    read: "lido",
    ledeStack: "Passe o mouse ou clique numa tecnologia marcada para ver onde ela foi usada.",
    ledeStackTouch: "Toque numa tecnologia marcada para ver onde ela foi usada.",
    stackHint: "Escolha uma tecnologia com ponto roxo.",
    usedIn: "usado em",
    readGuide: "ler guia →",
    allNotes: "todas as notas →",
    details: "ver detalhes",
    via: "via",
    coordinated: "divulgação coordenada",
    undisclosed: "não divulgado",
    activeProfile: "perfil ativo · sem reports listados aqui",
    viewProfile: "ver perfil",
    backToTop: "voltar ao topo ↑",
    theme: "Alternar tema claro/escuro",
    language: "Idioma",
    globalRank: "Rank global",
    badges: "Badges",
    labs: "labs",
    sev: { CRITICAL: "Crítica", HIGH: "Alta", MEDIUM: "Média", LOW: "Baixa" },
    sevPlural: { CRITICAL: "críticas", HIGH: "altas", MEDIUM: "médias", LOW: "baixas" },
    res: { Accepted: "aceito", Resolved: "resolvido", Unresolved: "em aberto", Duplicate: "duplicado" },
  },
  en: {
    available: "available",
    ctaVulns: "See vulnerabilities",
    ctaFind: "Find me",
    reports: "reports",
    report: "report",
    critical: "critical",
    sections: "Sections",
    navVulns: "Vulnerabilities",
    navFind: "Find me",
    navWork: "Work",
    navCreds: "Training",
    navStack: "Stack",
    navMeth: "Methodology",
    pathVulns: "/vulnerabilities",
    pathFind: "/find-me",
    pathWork: "/work",
    pathCreds: "/training",
    pathStack: "/stack",
    pathMeth: "/methodology",
    hVulns: "Vulnerabilities",
    hFind: "Find me",
    hWork: "Work",
    hCreds: "Training",
    hMeth: "Methodology",
    ledeVulns: "Reports filed through responsible disclosure. Click a target to see its findings.",
    across: "reports across",
    targets: "targets",
    vizHint: "Hover a square to see the finding.",
    duplicates: "duplicates (striped)",
    vizHintTouch: "Tap a square to see the finding.",
    platforms: "Bug bounty platforms",
    social: "Social",
    featured: "Featured",
    products: "Products",
    moreProjects: "More projects",
    practice: "Practice",
    certs: "Certifications",
    shelf: "Bookshelf",
    verify: "verify ↗",
    diploma: "technical diploma",
    read: "read",
    ledeStack: "Hover or click a marked technology to see where it was used.",
    ledeStackTouch: "Tap a marked technology to see where it was used.",
    stackHint: "Pick a technology with a purple dot.",
    usedIn: "used in",
    readGuide: "read guide →",
    allNotes: "all notes →",
    details: "show details",
    via: "via",
    coordinated: "coordinated disclosure",
    undisclosed: "undisclosed",
    activeProfile: "active profile · no reports listed here",
    viewProfile: "view profile",
    backToTop: "back to top ↑",
    theme: "Toggle light/dark theme",
    language: "Language",
    globalRank: "Global rank",
    badges: "Badges",
    labs: "labs",
    sev: { CRITICAL: "Critical", HIGH: "High", MEDIUM: "Medium", LOW: "Low" },
    sevPlural: { CRITICAL: "critical", HIGH: "high", MEDIUM: "medium", LOW: "low" },
    res: { Accepted: "accepted", Resolved: "resolved", Unresolved: "unresolved", Duplicate: "duplicate" },
  },
};

export type Strings = (typeof strings)["pt"];

const MONTHS_PT: Record<string, string> = {
  Jan: "jan", Feb: "fev", Mar: "mar", Apr: "abr", May: "mai", Jun: "jun",
  Jul: "jul", Aug: "ago", Sep: "set", Oct: "out", Nov: "nov", Dec: "dez",
};

/** "May 2026" → "mai 2026" in PT; untouched in EN. */
export function formatPeriod(period: string, lang: Lang) {
  if (lang === "en") return period;
  return period.replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, (m) => MONTHS_PT[m]);
}

const KEY = "pixo-lang";

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "pt" || saved === "en") return saved;
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith("pt") ? "pt" : "en";
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Strings };
const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* storage unavailable */
    }
  }, []);

  return <LangContext.Provider value={{ lang, setLang, t: strings[lang] }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
