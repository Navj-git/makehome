import fs from "node:fs";

const read = (p) => fs.readFileSync(new URL("../" + p, import.meta.url), "utf8");
const assert = (ok, message) => { if (!ok) throw new Error(message); };

const products = JSON.parse(read("products.json"));
assert(Array.isArray(products), "products.json must be an array");
assert(products.length > 0, "Fallback catalogue must not be empty");
const ids = new Set();
for (const p of products) {
  assert(p && typeof p === "object", "Every product must be an object");
  assert(typeof p.id === "string" && p.id, "Every product needs a string id");
  assert(!ids.has(p.id), "Duplicate product id: " + p.id);
  ids.add(p.id);
  assert(typeof p.name === "string" && p.name.trim(), "Every product needs a name");
  assert(typeof p.price === "number" && Number.isFinite(p.price) && p.price >= 0, "Invalid price for " + p.id);
  assert(Array.isArray(p.images), "images must be an array for " + p.id);
}

for (const file of ["index.html", "admin.html", "about.html", "contact.html"]) {
  const html = read(file);
  assert(/<html[\s>]/i.test(html), file + " is missing an html root");
  assert(/<\/html>/i.test(html), file + " is missing closing html tag");
}
const index = read("index.html");
assert(index.includes('src="app.js"'), "Storefront must load app.js");
assert(index.includes('src="config.js"'), "Storefront must load config.js");
const admin = read("admin.html");
assert(admin.includes("/api/publish"), "Admin must retain the publish API");
assert(admin.includes("/api/products"), "Admin must load the product API");
const worker = read("worker.js");
assert(worker.includes('url.pathname === "/api/products"'), "Worker product API route missing");
assert(worker.includes('url.pathname === "/api/publish"'), "Worker publish API route missing");
assert(worker.includes("env.ADMIN_TOKEN"), "Publish endpoint must remain protected by ADMIN_TOKEN");
const wrangler = JSON.parse(read("wrangler.jsonc").replace(/\/\*[\s\S]*?\*\//g, ""));
assert(wrangler.main === "worker.js", "Unexpected Worker entry point");
const staging = process.argv.includes("--staging");
if (staging) {
  assert(!Array.isArray(wrangler.d1_databases) || !wrangler.d1_databases.some(x => x.binding === "DB"), "Staging must not bind the production D1 database");
  assert(worker.includes("if (!env.DB)"), "Staging must use the static catalogue when D1 is unavailable");
} else {
  assert(Array.isArray(wrangler.d1_databases) && wrangler.d1_databases.some(x => x.binding === "DB"), "D1 DB binding missing");
}

console.log("MakeHome smoke tests passed.");
console.log("Validated " + products.length + " fallback products, storefront/admin pages, Worker routes, and D1 configuration.");
