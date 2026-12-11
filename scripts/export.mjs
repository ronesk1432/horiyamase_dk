import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
let html = await readFile(resolve(root, "index.html"), "utf8");

const FONT_MIME = {
    ".ttf": "font/ttf",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".otf": "font/otf"
};

async function inlineCssAssets(css, cssRelPath) {
    const cssDir = dirname(resolve(root, cssRelPath));
    const urlPattern = /url\(["']?([^"')]+\.(?:ttf|woff2?|otf))["']?\)/gi;
    const matches = [...css.matchAll(urlPattern)];
    let out = css;
    for (const m of matches) {
        const assetRel = m[1];
        if (assetRel.startsWith("data:") || assetRel.startsWith("http")) continue;
        const assetPath = resolve(cssDir, assetRel);
        const mime = FONT_MIME[extname(assetPath).toLowerCase()] || "application/octet-stream";
        const b64 = (await readFile(assetPath)).toString("base64");
        out = out.replace(m[0], `url("data:${mime};base64,${b64}")`);
    }
    return out;
}

const cssMatches = [...html.matchAll(/<link rel="stylesheet" href="(src\/[^"]+)">/g)];
for (const m of cssMatches) {
    const rawCss = await readFile(resolve(root, m[1]), "utf8");
    const css = await inlineCssAssets(rawCss, m[1]);
    const safeCss = css.replace(/<\/style/gi, '<\\/style');
    html = html.replace(m[0], () => `<style data-source="${m[1]}">${safeCss}</style>`);
}

const jsMatches = [...html.matchAll(/<script src="(src\/[^"]+)"><\/script>/g)];
for (const m of jsMatches) {
    const js = await readFile(resolve(root, m[1]), "utf8");
    const safeJs = js.replace(/<\/script/gi, '<\\/script');
    html = html.replace(m[0], () => `<script data-source="${m[1]}">${safeJs}</script>`);
}

await mkdir(resolve(root, "dist"), { recursive: true });
await writeFile(resolve(root, "dist", "index.html"), html, "utf8");
console.log(`Exported standalone dist/index.html (${cssMatches.length} CSS, ${jsMatches.length} JS modules).`);
