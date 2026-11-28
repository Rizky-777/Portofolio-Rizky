import fs from "node:fs";
import path from "node:path";

function getAllFiles(dir, exts = [".ts", ".tsx", ".html", ".json"]) {
  let results = [];
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (file !== "node_modules" && file !== "dist" && file !== ".git") {
        results = results.concat(getAllFiles(fullPath, exts));
      }
    } else {
      if (exts.some(ext => file.endsWith(ext))) {
        results.push(fullPath);
      }
    }
  }
  return results;
}

const files = getAllFiles("client/src");
files.push("client/index.html");

const urlRegex = /(https?:\/\/[^\s"'`<>{}|\\^]+)/g;
const imgRegex = /["'](\/(?:certificates|documentation|assets|images)?[^"'\s]+\.(?:webp|png|jpg|jpeg|svg|pdf))["']/g;

const allUrls = new Set();
const allImgRefs = new Set();

const linkDetails = [];
const imgDetails = [];

for (const f of files) {
  const content = fs.readFileSync(f, "utf-8");
  
  let match;
  while ((match = urlRegex.exec(content)) !== null) {
    const url = match[1].replace(/[,\);]+$/, "");
    allUrls.add(url);
    linkDetails.push({ file: f, url });
  }

  while ((match = imgRegex.exec(content)) !== null) {
    const imgPath = match[1];
    allImgRefs.add(imgPath);
    imgDetails.push({ file: f, imgPath });
  }
}

console.log("=== ALL UNIQUE EXTERNAL URLS ===");
for (const u of Array.from(allUrls).sort()) {
  console.log(u);
}

console.log("\n=== ALL UNIQUE IMAGE / ASSET REFERENCES ===");
for (const img of Array.from(allImgRefs).sort()) {
  const localPath = path.join("client/public", img.startsWith("/") ? img.slice(1) : img);
  const exists = fs.existsSync(localPath);
  console.log(`${exists ? "[EXISTS]" : "[MISSING]"} ${img}`);
}

fs.writeFileSync("scripts/audit_output_urls.json", JSON.stringify(linkDetails, null, 2));
fs.writeFileSync("scripts/audit_output_imgs.json", JSON.stringify(imgDetails, null, 2));
