// Turns the public-safe listings CSV into data/listings.json.
// Usage: npm run import-listings -- /path/to/public-listings.csv
//
// Only four columns are kept: name, city, phone, category. Every other column
// (contact names, priority, notes, status and so on) is dropped, so it can
// never end up on the website. Rows marked Excluded in any column are skipped.

import fs from "node:fs";
import path from "node:path";

const file = process.argv[2];
if (!file) {
  console.error("Give the CSV path: npm run import-listings -- path/to/file.csv");
  process.exit(1);
}

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((f) => f.trim() !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((f) => f.trim() !== "")) rows.push(row);
  return rows;
}

const rows = parseCsv(fs.readFileSync(file, "utf8").replace(/^﻿/, ""));
const header = rows.shift().map((h) => h.trim().toLowerCase());
const find = (...names) => header.findIndex((h) => names.includes(h));
const col = {
  name: find("name", "business name", "business_name", "business"),
  city: find("city", "town"),
  phone: find("phone", "phone number"),
  category: find("category", "type", "specialty"),
};
// Optional: a "verified" column (yes/true/checked) marks checked listings.
const verifiedCol = find("verified");
for (const [k, v] of Object.entries(col)) {
  if (v === -1) { console.error(`Missing a "${k}" column. Header was: ${header.join(", ")}`); process.exit(1); }
}

const seen = new Set();
const slug = (s) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const out = [];
for (const r of rows) {
  if (r.some((f) => f.trim().toLowerCase() === "excluded")) continue;
  const name = (r[col.name] ?? "").trim();
  if (!name) continue;
  const city = (r[col.city] ?? "").trim();
  let id = slug(`${name}-${city}`) || `listing-${out.length + 1}`;
  while (seen.has(id)) id += "-2";
  seen.add(id);
  out.push({
    id,
    name,
    city,
    phone: (r[col.phone] ?? "").trim(),
    category: (r[col.category] ?? "").trim(),
    verified: verifiedCol !== -1 && /^(yes|true|y|1|checked)/i.test((r[verifiedCol] ?? "").trim()),
  });
}

const dest = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "data", "listings.json");
fs.writeFileSync(dest, JSON.stringify(out, null, 2) + "\n");
console.log(`Wrote ${out.length} listings to data/listings.json (name, city, phone, category only).`);
