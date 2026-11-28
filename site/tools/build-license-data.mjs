import fs from "node:fs";
import path from "node:path";

const root = path.resolve(
  path.dirname(new URL(import.meta.url).pathname),
  "..",
);
const dir = path.resolve(root, "../licenses");
const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".md") && f !== "index.md")
  .sort();

const data = {};
for (const file of files) {
  data[file.replace(/\.md$/, "")] = fs.readFileSync(path.join(dir, file), "utf8");
}

fs.writeFileSync(
  path.join(root, "src/licenseTexts.json"),
  `${JSON.stringify(data, null, 2)}\n`,
);
console.log(`wrote src/licenseTexts.json (${files.length} licenses)`);