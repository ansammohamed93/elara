// GitHub Pages answers unknown paths with 404.html, so every route gets its own
// folder with a copy of the shell.
import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["treatments", "skinlab", "about", "contact"];
const treatments = ["laser", "hydrafacial", "microneedling", "peel", "cleanse", "consult"];

for (const route of [...routes, ...treatments.map((id) => `treatments/${id}`)]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}
copyFileSync("docs/index.html", "docs/404.html");
