export function isTodo(value: string | undefined | null): boolean {
  if (!value) return true;
  const normalized = value.trim().toUpperCase();
  return normalized.length === 0 || normalized.startsWith("TODO") || normalized.includes("TODO:");
}

export function hasRealText(value: string | undefined | null): value is string {
  return typeof value === "string" && value.trim().length > 0 && !isTodo(value);
}

export function cleanRoadmapItems(items: string[]): string[] {
  return items.filter((item) => !item.toUpperCase().includes("TODO"));
}

export interface ProjectLinkEntry {
  key: string;
  label: string;
  url: string;
}

const LINK_LABELS: Record<string, string> = {
  demo: "Live prototype",
  caseStudy: "Case study",
  github: "GitHub",
  buildLog: "Build log",
};

export function getValidProjectLinks(links: Record<string, string | undefined>): ProjectLinkEntry[] {
  return Object.entries(links)
    .filter((entry): entry is [string, string] => hasRealText(entry[1]))
    .map(([key, url]) => ({
      key,
      label: LINK_LABELS[key] ?? key,
      url,
    }));
}
