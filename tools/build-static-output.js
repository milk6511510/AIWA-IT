const fs = require("node:fs");
const path = require("node:path");

const outputDirectory = "public";
const siteFiles = [
  "index.html",
  "history.html",
  "brand-story.html",
  "our-role.html",
  "company-service.html",
  "global.html",
  "green.html",
  "download.html",
  "news.html",
  "hero-motion-preview.html",
  "styles.css",
  "script.js",
];
const themeArchive = path.join(
  "wordpress-theme",
  "aiwa-international.zip",
);

function copyDirectory(source, destination) {
  fs.mkdirSync(destination, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      copyDirectory(sourcePath, destinationPath);
    } else {
      fs.copyFileSync(sourcePath, destinationPath);
    }
  }
}

fs.rmSync(outputDirectory, { recursive: true, force: true });
fs.mkdirSync(outputDirectory, { recursive: true });

for (const file of siteFiles) {
  fs.copyFileSync(file, path.join(outputDirectory, file));
}
copyDirectory("assets", path.join(outputDirectory, "assets"));

const archiveOutputPath = path.join(outputDirectory, themeArchive);
fs.mkdirSync(path.dirname(archiveOutputPath), { recursive: true });
fs.copyFileSync(themeArchive, archiveOutputPath);
