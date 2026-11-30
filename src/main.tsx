import { hydrateRoot } from "react-dom/client";
import App from "./App";
import type { PortfolioContent } from "./content/model";

const root = document.getElementById("root");
const data = document.getElementById("portfolio-content")?.textContent;
if (root && data) {
  const content: PortfolioContent = JSON.parse(data);
  hydrateRoot(root, <App {...content} />);
}
