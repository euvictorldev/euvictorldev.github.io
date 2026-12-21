import { findings, type Finding, type Severity, type VulnDetail } from "@/data/exploits";

export const SEVERITIES: Severity[] = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];
const ORDER: Record<Severity, number> = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
export const bySeverity = (a: { severity: Severity }, b: { severity: Severity }) =>
  ORDER[a.severity] - ORDER[b.severity];

/** CSS class carrying the severity colour. */
export const sevClass = (s: Severity) => `s-${s[0].toLowerCase()}`;

/** One entry per report, with a stable id linking chart squares to list lines. */
export type Report = VulnDetail & { id: string; finding: Finding; targetIndex: number };

export const reports: Report[] = findings.flatMap((f, ti) =>
  f.details.map((d, j) => ({ ...d, id: `${ti}-${j}`, finding: f, targetIndex: ti })),
);

export const countBy = (s: Severity) => reports.filter((r) => r.severity === s).length;
export const reportsOn = (platform: string) => reports.filter((r) => r.finding.platform === platform);
