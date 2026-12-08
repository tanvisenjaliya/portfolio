export interface PrdTocItem {
  id: string;
  label: string;
  number: string;
}

export const PRD_TOC_ITEMS: PrdTocItem[] = [
  { id: "overview", number: "01", label: "Product overview" },
  { id: "problem", number: "02", label: "Problem it solves" },
  { id: "users", number: "03", label: "Target users" },
  { id: "features", number: "04", label: "Core features" },
  { id: "metrics", number: "05", label: "Success metrics" },
  { id: "roadmap", number: "06", label: "Roadmap" },
  { id: "changelog", number: "07", label: "Changelog" },
];
