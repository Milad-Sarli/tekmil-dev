import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const serverEntry = pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href;

const { render, prerenderTargets, buildSitemap } = await import(serverEntry);
const template = await readFile(path.join(dist, "index.html"), "utf8");

if (!template.includes("<!--app-html-->") || !template.includes("<!--app-head-start-->")) {
  throw new Error("Client build is missing prerender placeholders in dist/index.html");
}

function applyTemplate(source, rendered) {
  return source
    .replace(
      /<html lang="[^"]*" dir="[^"]*">/,
      `<html lang="${rendered.attrs.lang}" dir="${rendered.attrs.dir}">`,
    )
    .replace(
      /<!--app-head-start-->[\s\S]*?<!--app-head-end-->/,
      `<!--app-head-start-->\n    ${rendered.head}\n    <!--app-head-end-->`,
    )
    .replace("<!--app-html-->", rendered.html);
}

for (const target of prerenderTargets()) {
  const rendered = render(target.url);
  const output = applyTemplate(template, rendered);
  const filePath = path.join(dist, target.file);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, output);
  console.log(`prerendered ${target.url} -> ${target.file}`);
}

await writeFile(path.join(dist, "sitemap.xml"), buildSitemap());
console.log("wrote sitemap.xml");
