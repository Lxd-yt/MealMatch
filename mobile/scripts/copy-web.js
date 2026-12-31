// Copies the NutriQuest static site (the repo root) into mobile/www for the Android app,
// adding the small native bridge script to each page. Run: node scripts/copy-web.js
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..", ".."); // repo root = the live website
const OUT = path.resolve(__dirname, "..", "www");
const BRIDGE = path.join(__dirname, "..", "native", "native-bridge.js");

// Everything the website needs to run; tools/, supabase/, server/ and docs are not shipped.
const FILES = [
  "index.html",
  "preferences.html",
  "location.html",
  "meals.html",
  "order.html",
  "upgrade.html",
  "plan.html",
  "compare.html",
  "styles.css",
  "app.js",
  "api.js",
  "billing.js",
  "planner.js",
  "compare.js",
  "data.js",
  "menus-data.js",
  "grocery-data.js",
  "recipes-data.js",
  "food-check.js",
  "supabase-config.js"
];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

let total = 0;
for (const name of FILES) {
  const src = path.join(ROOT, name);
  if (!fs.existsSync(src)) {
    console.error("copy-web: missing site file " + name);
    process.exit(1);
  }
  let data = fs.readFileSync(src);
  if (name.endsWith(".html")) {
    let html = data.toString("utf8");
    const tag = '<script src="native-bridge.js"></script>\n';
    if (!html.includes('src="native-bridge.js"')) {
      const i = html.toLowerCase().lastIndexOf("</body>");
      html = i >= 0 ? html.slice(0, i) + tag + html.slice(i) : html + tag;
    }
    data = Buffer.from(html, "utf8");
  }
  fs.writeFileSync(path.join(OUT, name), data);
  total += data.length;
}
fs.copyFileSync(BRIDGE, path.join(OUT, "native-bridge.js"));
console.log("copy-web: copied " + FILES.length + " site files + native-bridge.js into www (" + (total / 1048576).toFixed(1) + " MB)");
