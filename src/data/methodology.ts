export type Methodology = {
  slug: string;
  title: string;
  href: string;
  cheatsheet?: string;
  description: { pt: string; en: string };
  /** Chapter titles, in reading order — mirrors the h2s of the guide page. */
  chapters: string[];
};

export const methodologies: Methodology[] = [
  {
    slug: "idor-hunting",
    title: "IDOR Hunting — Zero to Advanced",
    href: "/methodology/idor-hunting/",
    cheatsheet: "/methodology/idor-hunting/cheatsheet.html",
    description: {
      pt: "Notas de método ofensivo mantidas e atualizadas: do que é IDOR até a escrita do report.",
      en: "Offensive-security notes kept up to date: from what IDOR is to writing the report.",
    },
    chapters: [
      "What IDOR Actually Is",
      "Recon & Target Selection",
      "Identifying IDOR Candidates",
      "Testing Methodology",
      "Bypass Techniques",
      "GraphQL IDOR",
      "Advanced Techniques",
      "Tooling & Automation",
      "AI-Assisted IDOR Hunting",
      "Writing the Report",
      "Practice & Resources",
    ],
  },
];
