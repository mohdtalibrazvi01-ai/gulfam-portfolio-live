// Repository smoke checks for the presentation layer. No external packages needed.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const check = (name, fn) => {
  try { fn(); console.log("PASS " + name); }
  catch (error) { console.error("FAIL " + name + ": " + error.message); process.exitCode = 1; }
};
const app = read("src/App.js");
const hero = read("src/components/Hero.jsx");
const studies = read("src/components/CaseStudies.jsx");
const data = read("src/data.js");
const contact = read("src/components/Contact.jsx");
check("Case studies imported and rendered", () => {
  assert.match(app, /import CaseStudies from/);
  assert.match(app, /<CaseStudies\s*\/>/);
  assert.match(studies, /FEATURED_CASE_STUDIES\.map/);
});
check("Three original artwork files exist for featured studies", () => {
  for (const file of ["logo1.jpg", "wlogo1.jpg", "w101.jpg"]) {
    assert.ok(fs.existsSync(path.join(root, "public", "works", file)), file);
  }
  assert.equal((data.match(/status: "Portfolio concept"/g) || []).length, 3);
});
check("Case-study copy does not present unverified client outcomes", () => {
  assert.match(studies, /not claims of paid client commissions/i);
  assert.match(studies, /portfolio concept/i);
});
check("Hero no longer uses generic aurora gradients", () => {
  assert.doesNotMatch(hero, /\baurora\b|text-gradient|linear-gradient|radial-gradient/i);
  assert.match(hero, /Good design\./);
  assert.match(hero, /No magic tricks\./);
});
check("Hero CTAs point to existing sections", () => {
  assert.match(hero, /go\("#case-studies"\)/);
  assert.match(hero, /go\("#contact"\)/);
  assert.match(studies, /id="case-studies"/);
  assert.match(contact, /id="contact"/);
});
check("No fake social profile buttons", () => {
  assert.doesNotMatch(contact, /href: "https:\/\/(instagram|linkedin|dribbble)\.com"/);
});
check("Unverified reviews and stats are not mounted", () => {
  assert.doesNotMatch(app, /<Testimonials\s*\/>|<Stats\s*\/>/);
});
check("Images have alt text and native lazy loading", () => {
  assert.match(studies, /alt=\{project\.alt\}/);
  assert.match(studies, /loading="lazy"/);
});
console.log(process.exitCode ? "Portfolio smoke checks FAILED" : "Portfolio smoke checks PASSED");
