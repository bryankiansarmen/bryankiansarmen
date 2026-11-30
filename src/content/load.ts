import fixture from "./portfolio.json";
import { validatePortfolio } from "./model";

async function loadPortfolio() {
  const { VERCEL_ENV } = process.env;
  const SANITY_PROJECT_ID = process.env.SANITY_PROJECT_ID ?? import.meta.env.SANITY_PROJECT_ID;
  const SANITY_DATASET = process.env.SANITY_DATASET ?? import.meta.env.SANITY_DATASET;
  const SANITY_READ_TOKEN = process.env.SANITY_READ_TOKEN ?? import.meta.env.SANITY_READ_TOKEN;
  if (!SANITY_PROJECT_ID && !SANITY_DATASET && !SANITY_READ_TOKEN && VERCEL_ENV !== "production") return validatePortfolio(fixture);
  if (!SANITY_PROJECT_ID || !SANITY_DATASET || !SANITY_READ_TOKEN || !/^[a-z0-9]+$/.test(SANITY_PROJECT_ID)) {
    throw new Error("Configure SANITY_PROJECT_ID, SANITY_DATASET and SANITY_READ_TOKEN for published content");
  }
  const endpoint = new URL("https://" + SANITY_PROJECT_ID + ".api.sanity.io/v2025-02-19/data/query/" + encodeURIComponent(SANITY_DATASET));
  endpoint.searchParams.set("perspective", "published");
  endpoint.searchParams.set("query", '*[_type == "portfolio" && _id == "portfolio"][0]{profile{..., "resumeUrl": resume.asset->url}, experiences, projects, skills, education, certifications}');
  const response = await fetch(endpoint, { headers: { Authorization: "Bearer " + SANITY_READ_TOKEN }, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error("Sanity content request failed with HTTP " + response.status);
  const { result } = await response.json();
  if (result?.profile && result.profile.resumeUrl === null) delete result.profile.resumeUrl;
  if (result) result.certifications ??= [];
  return validatePortfolio(result);
}

let portfolio: ReturnType<typeof loadPortfolio> | undefined;
export const getPortfolio = () => portfolio ??= loadPortfolio();
