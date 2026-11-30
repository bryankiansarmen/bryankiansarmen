import type { APIContext } from "astro";
import { getPortfolio } from "../content/load";

export async function GET({ site }: APIContext) {
  const { projects } = await getPortfolio();
  const paths = ["/", ...projects.filter(project => project.caseStudy?.length).map(project => "/projects/" + project.slug + "/")];
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths.map(path => "<url><loc>" + new URL(path, site) + "</loc></url>").join("") + "</urlset>",
    { headers: { "Content-Type": "application/xml" } });
}
