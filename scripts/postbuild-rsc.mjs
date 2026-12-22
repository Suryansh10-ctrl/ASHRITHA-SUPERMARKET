import fs from "node:fs";
import path from "node:path";

/**
 * Next.js 16 static export writes segment RSC payloads to:
 *   out/<route>/__next.<route>/__PAGE__.txt
 * while the client router requests the dot-separated filename:
 *   /<route>/__next.<route>.__PAGE__.txt
 * Copy each nested __PAGE__.txt to its dot-separated sibling so plain static
 * hosts never emit 404 responses during client-side link prefetch/navigation.
 */
const OUT_DIR = path.resolve("out");

let copied = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (entry.name === "__PAGE__.txt") {
      const parentDir = path.dirname(full);
      const parentName = path.basename(parentDir);
      if (parentName.startsWith("__next.")) {
        const siblingPath = path.join(
          path.dirname(parentDir),
          `${parentName}.__PAGE__.txt`
        );
        fs.copyFileSync(full, siblingPath);
        copied += 1;
      }
    }
  }
}

if (fs.existsSync(OUT_DIR)) {
  walk(OUT_DIR);
}

console.log(`Aliased ${copied} static export RSC segment file(s).`);
