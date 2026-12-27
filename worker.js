const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}
function clean(value, max = 5000) {
  return String(value == null ? "" : value).trim().slice(0, max);
}
async function readProducts(db) {
  const { results: rows } = await db.prepare(
    "SELECT id, name, brand, category, price, description, product_type, warranty, delivery_available, specs_json, variants_json, variant_unit FROM products ORDER BY rowid"
  ).all();
  if (!rows.length) return [];
  const { results: pics } = await db.prepare(
    "SELECT product_id, data_url FROM product_images ORDER BY product_id, position"
  ).all();
  const byId = new Map();
  for (const pic of pics) {
    if (!byId.has(pic.product_id)) byId.set(pic.product_id, []);
    byId.get(pic.product_id).push(pic.data_url);
  }
  return rows.map(p => ({ ...p, price: Number(p.price), delivery_available: p.delivery_available !== 0, specs: (() => { try { return JSON.parse(p.specs_json || "{}"); } catch { return {}; } })(), variants: (() => { try { return JSON.parse(p.variants_json || "[]"); } catch { return []; } })(), images: byId.get(p.id) || [] }));
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/products" && request.method === "GET") {
      try {
        const products = await readProducts(env.DB);
        if (products.length) return json(products);
        const fallbackUrl = new URL("/products.json", request.url);
        return env.ASSETS.fetch(new Request(fallbackUrl, request));
      } catch (err) {
        return json({ error: "Catalogue temporarily unavailable." }, 500);
      }
    }
    if (url.pathname === "/api/publish" && request.method === "POST") {
      if (!env.ADMIN_TOKEN) return json({ error: "Publishing is not configured yet." }, 503);
      const auth = request.headers.get("authorization") || "";
      if (auth !== "Bearer " + env.ADMIN_TOKEN) return json({ error: "Incorrect admin password." }, 401);
      let incoming;
      try { incoming = await request.json(); }
      catch { return json({ error: "Invalid JSON catalogue." }, 400); }
      if (!Array.isArray(incoming) || incoming.length > 100) {
        return json({ error: "Catalogue must contain between 0 and 100 products." }, 400);
      }
      const ids = new Set();
      const products = [];
      for (const item of incoming) {
        const id = clean(item.id, 80);
        const name = clean(item.name, 180);
        const images = Array.isArray(item.images) ? item.images.slice(0, 5) : [];
        if (!id || !name || ids.has(id)) return json({ error: "Each product needs a unique ID and name." }, 400);
        ids.add(id);
        if (images.some(img => typeof img !== "string" || !img.startsWith("data:image/jpeg;base64,") || img.length > 1800000)) {
          return json({ error: "Each JPEG image must be under 1.35 MB. Reduce the image size and try again." }, 413);
        }
        products.push({
          id, name, brand: clean(item.brand, 120), category: clean(item.category, 80),
          price: Number.isFinite(Number(item.price)) && Number(item.price) >= 0 ? Number(item.price) : 0,
          description: clean(item.description, 3000), product_type: clean(item.product_type, 120), warranty: clean(item.warranty, 80), delivery_available: item.delivery_available !== false, specs: item.specs && typeof item.specs === "object" && !Array.isArray(item.specs) ? Object.fromEntries(Object.entries(item.specs).slice(0, 20).map(([k,v]) => [clean(k,60), clean(v,160)]).filter(([k,v]) => k && v)) : {}, variant_unit: clean(item.variant_unit, 40) || "Size", variants: Array.isArray(item.variants) ? item.variants.slice(0, 30).map(v => ({ label: clean(v.label, 80), price: Number.isFinite(Number(v.price)) && Number(v.price) >= 0 ? Number(v.price) : 0 })).filter(v => v.label) : [], images
        });
      }
      const statements = [
        env.DB.prepare("DELETE FROM product_images"),
        env.DB.prepare("DELETE FROM products")
      ];
      for (const p of products) {
        statements.push(env.DB.prepare(
          "INSERT INTO products (id, name, brand, category, price, description, product_type, warranty, delivery_available, specs_json, variants_json, variant_unit) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
        ).bind(p.id, p.name, p.brand, p.category, p.price, p.description, p.product_type, p.warranty, p.delivery_available ? 1 : 0, JSON.stringify(p.specs), JSON.stringify(p.variants), p.variant_unit));
        p.images.forEach((img, i) => statements.push(env.DB.prepare(
          "INSERT INTO product_images (product_id, position, data_url) VALUES (?, ?, ?)"
        ).bind(p.id, i, img)));
      }
      try {
        await env.DB.batch(statements);
        return json({ ok: true, count: products.length });
      } catch (err) {
        return json({ error: "Publish failed. Your existing live catalogue was not confirmed as changed. Check image sizes and try again." }, 500);
      }
    }
    return env.ASSETS.fetch(request);
  }
};
