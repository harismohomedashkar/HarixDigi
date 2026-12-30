import fs from "node:fs";
import path from "node:path";

const IMAGE = /\.(webp|avif|png|jpe?g|gif)$/i;

// Lists the images inside a folder under /public (e.g. "images/memo/aws-saa-c03") as URL paths,
// in natural order: 001-, 002-, ... 010-. Runs on the server at build time only.
// Returns [] when the folder doesn't exist.
export function folderImages(folder) {
    const clean = folder.replace(/^\/+|\/+$/g, "");
    const dir = path.join(process.cwd(), "public", clean);
    try {
        return fs
            .readdirSync(dir)
            .filter((f) => IMAGE.test(f))
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
            .map((f) => `/${clean}/${encodeURIComponent(f)}`);
    } catch {
        return [];
    }
}