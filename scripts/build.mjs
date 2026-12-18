import {build} from "esbuild";
import {readFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outfile = path.join(root, "index.js");

await build({
    entryPoints: [path.join(root, "src", "index.js")],
    outfile,
    bundle: true,
    platform: "browser",
    format: "cjs",
    target: ["es2020"],
    external: ["siyuan"],
    legalComments: "none",
    logLevel: "silent",
});

const output = await readFile(outfile, "utf8");
const requires = Array.from(output.matchAll(/\brequire\(\s*["']([^"']+)["']\s*\)/g), (match) => match[1]);
const disallowed = requires.filter((name) => name !== "siyuan");
if (disallowed.length || /\bcreateRequire\b/.test(output)) {
    throw new Error(`Unexpected runtime module dependency: ${disallowed.join(", ") || "createRequire"}`);
}

console.log(`Built ${path.relative(root, outfile)} (${Buffer.byteLength(output)} bytes; runtime require: siyuan)`);
