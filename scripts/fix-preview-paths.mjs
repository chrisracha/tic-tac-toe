// The preview build (npm run build:preview) is a plain folder we can host as a Claude artifact.
// Two small fixes are needed after `next build` for that:
//  1. The artifact host doesn't allow names that start with "_", so _next/ becomes nxt/.
//  2. Next.js writes font URLs in the CSS relative to the page, but browsers read them relative
//     to the CSS file itself, so they'd 404. We point them at ../media/ where the fonts really are.
// The normal `npm run build` (what Vercel runs) doesn't use this script at all.
import { readdirSync, readFileSync, renameSync, statSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";

const OUT = "out";

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

for (const file of walk(OUT).filter((f) => [".html", ".js", ".css", ".txt"].includes(extname(f)))) {
  let text = readFileSync(file, "utf8");
  if (file.endsWith(".css")) text = text.replaceAll("url(_next/static/media/", "url(../media/");
  text = text.replaceAll("_next/static/", "nxt/static/");
  writeFileSync(file, text);
}

renameSync(join(OUT, "_next"), join(OUT, "nxt"));
console.log("Preview build ready in out/ (assets in out/nxt).");
