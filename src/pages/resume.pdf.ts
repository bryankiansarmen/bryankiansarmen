import { getPortfolio } from "../content/load";

export async function GET() {
  const { profile } = await getPortfolio();
  if (!profile.resumeUrl) return new Response(null, { status: 404 });
  const response = await fetch(profile.resumeUrl, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error("Could not fetch the public résumé PDF");
  const bytes = await response.arrayBuffer();
  if (bytes.byteLength > 10_000_000 || new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-") {
    throw new Error("The public résumé must be a PDF no larger than 10 MB");
  }
  return new Response(bytes, { headers: { "Content-Type": "application/pdf" } });
}
