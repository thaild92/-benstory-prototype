// Usage: start the website, then run npm run smoke (optional BASE_URL).
const base = process.env.BASE_URL || "http://localhost:3000";
const locales = ["en", "vi", "ko"];
const slugs = ["academic-editorial", "science-illustrations", "modern-cover", "digital-learning", "humanities-typesetting", "visual-learning"];
const paths = ["", "/about", "/portfolios", "/privacy", ...slugs.map(s => "/portfolios/" + s)];
let count = 0;
for (const locale of locales) {
  for (const path of paths) {
    const url = base + "/" + locale + path;
    const response = await fetch(url);
    const html = await response.text();
    if (response.status !== 200 || !html.includes('lang="' + locale + '"')) {
      throw new Error(url + ": unexpected response " + response.status);
    }
    count++;
    console.log("OK", locale + path);
  }
}
const invalid = await fetch(base + "/en/portfolios/unknown-project");
if (invalid.status !== 404) throw new Error("Expected 404 for an invalid slug");
const root = await fetch(base + "/");
if (!root.url.endsWith("/en")) throw new Error("Expected root redirect to /en");
console.log(count + " routes passed, plus redirect + 404.");
