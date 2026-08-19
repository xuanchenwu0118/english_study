import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "dist");

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyFile(name) {
  const src = path.join(root, name);
  const dest = path.join(outDir, name);
  fs.copyFileSync(src, dest);
}

function cleanDir(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      cleanDir(full);
      fs.rmdirSync(full);
    } else {
      fs.unlinkSync(full);
    }
  }
}

if (fs.existsSync(outDir)) {
  cleanDir(outDir);
} else {
  ensureDir(outDir);
}

const files = fs.readdirSync(root).filter((name) => {
  if (name === "dist") return false;
  if (name.startsWith(".")) return false;
  const ext = path.extname(name).toLowerCase();
  return [".html", ".js", ".json", ".webmanifest", ".svg", ".png"].includes(ext);
});

for (const file of files) {
  copyFile(file);
}

console.log(`Built ${files.length} files to dist/`);
