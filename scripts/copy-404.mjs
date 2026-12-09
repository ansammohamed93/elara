// GitHub Pages serves 404.html for unknown paths. Every real route also gets its
// own directory with an index.html, so the path answers 200 and the app boots
// straight into the page.
import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["services", "skin-lab", "booking", "contact"];

// One directory per treatment page. Add the slug here when a treatment is added
// to src/content/ar/index.js under services.items.
const detailRoutes = [
  "services/acne",
  "services/pigmentation",
  "services/laser",
  "services/botox",
  "services/peel",
  "services/sensitivity",
  "services/hair",
  "services/consult",
];

for (const route of [...routes, ...detailRoutes]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length + detailRoutes.length} route entries written`);
