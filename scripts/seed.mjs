import { readFile } from "node:fs/promises";

const { SANITY_PROJECT_ID, SANITY_DATASET, SANITY_WRITE_TOKEN } = process.env;
if (!SANITY_PROJECT_ID || !/^[a-z0-9]+$/.test(SANITY_PROJECT_ID) || !SANITY_DATASET || !SANITY_WRITE_TOKEN) {
  throw new Error("Set SANITY_PROJECT_ID, SANITY_DATASET and SANITY_WRITE_TOKEN");
}
const content = JSON.parse(await readFile(new URL("../src/content/portfolio.json", import.meta.url), "utf8"));
function addKeys(value) {
  if (Array.isArray(value)) return value.map((entry, index) => entry && typeof entry === "object"
    ? { ...addKeys(entry), _key: "entry-" + index } : entry);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, addKeys(entry)]));
  return value;
}
const url = "https://" + SANITY_PROJECT_ID + ".api.sanity.io/v2025-02-19/data/mutate/" + encodeURIComponent(SANITY_DATASET);
const response = await fetch(url, {
  method: "POST",
  headers: { Authorization: "Bearer " + SANITY_WRITE_TOKEN, "Content-Type": "application/json" },
  body: JSON.stringify({ mutations: [{ createIfNotExists: { _type: "portfolio", _id: "portfolio", ...addKeys(content) } }] }),
  signal: AbortSignal.timeout(15000),
});
if (!response.ok) throw new Error("Sanity seed failed with HTTP " + response.status);
console.log("Portfolio seed complete. Existing records were preserved.");
