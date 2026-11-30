import fixture from "./portfolio.json" with { type: "json" };

type Project = Omit<(typeof fixture.projects)[number], "caseStudy"> & {
  caseStudy?: { heading: string; text: string }[];
};

export type PortfolioContent = Omit<typeof fixture, "profile" | "projects" | "certifications"> & {
  profile: typeof fixture.profile & { resumeUrl?: string };
  projects: Project[];
  certifications: { title: string; issuer: string; date?: string; url?: string }[];
};

export function validatePortfolio(value: unknown): PortfolioContent {
  function check(sample: unknown, actual: unknown, path: string): void {
    if (path === "portfolio.profile.highlights" && actual == null) return;
    if (Array.isArray(sample) && Array.isArray(actual)) {
      if (sample.length) actual.forEach((entry, index) => check(sample[0], entry, path + "." + index));
      return;
    }
    if (sample && typeof sample === "object" && actual && typeof actual === "object") {
      for (const [key, child] of Object.entries(sample)) {
        check(child, (actual as Record<string, unknown>)[key], path + "." + key);
      }
      return;
    }
    if (typeof sample === "string" && typeof actual === "string" && actual.trim()) return;
    throw new Error("Invalid portfolio field: " + path);
  }
  check(fixture, value, "portfolio");
  const content = value as PortfolioContent;
  const https = (url: string) => {
    if (new URL(url).protocol !== "https:") throw new Error("Portfolio links must use HTTPS");
  };
  const { profile } = content;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) throw new Error("Invalid contact email");
  [profile.github, profile.linkedin].forEach(https);
  if (profile.resumeUrl) {
    https(profile.resumeUrl);
    if (new URL(profile.resumeUrl).hostname !== "cdn.sanity.io") throw new Error("Resume must be a Sanity asset");
  }
  if (!content.experiences.length || !content.projects.length) throw new Error("Missing published experience or projects");
  const slugs = new Set<string>();
  for (const project of content.projects) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || slugs.has(project.slug)) throw new Error("Invalid or duplicate project slug: " + project.slug);
    slugs.add(project.slug);
    project.repositories.forEach(link => https(link.href));
    https(project.demoLink);
    if (project.caseStudy !== undefined) check([{ heading: "", text: "" }], project.caseStudy, project.slug + ".caseStudy");
  }
  for (const entry of content.certifications) {
    check({ title: "", issuer: "" }, entry, "certification");
    if (entry.url) https(entry.url);
  }
  return { ...content, profile: { ...profile, highlights: profile.highlights ?? [] } };
}
