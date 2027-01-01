#!/usr/bin/env node
// Does it take Bitcoin? A small MCP server over stdio. No dependencies. Node 18 or later.
// Data: https://data.bitcoinionaire.com/api.html
import { createInterface } from "node:readline";
const BASE = "https://data.bitcoinionaire.com/api/v1/";
const cache = new Map();
async function get(file) {
  const hit = cache.get(file);
  if (hit && Date.now() - hit.t < 3600e3) return hit.v;
  const r = await fetch(BASE + file);
  if (!r.ok) throw new Error("The data file could not be read: HTTP " + r.status);
  const v = await r.json();
  cache.set(file, { t: Date.now(), v });
  return v;
}
const fold = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const MEANS = { verified: "says on its own website that it takes crypto", unverified: "no current statement found on its own website; that is not a refusal", indirect: "only through somebody else" };
// Every tool only reads public files, so a client can run it, and repeat it, without asking first.
const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true };
const tools = [
  { name: "does_it_take_crypto", description: "Look up whether a luxury company or brand says, on its own website, that it takes cryptocurrency. Returns the answer, the date checked and the source. Always show the date.", annotations, inputSchema: { type: "object", properties: { company: { type: "string", description: "Company or brand name, for example Rolex" } }, required: ["company"] } },
  { name: "crypto_payment_terms", description: "Published terms of a luxury seller that takes crypto: fee, what a refund is paid in, how long the price is held. Empty fields mean that nothing was found.", annotations, inputSchema: { type: "object", properties: { company: { type: "string" } }, required: ["company"] } },
  { name: "list_companies", description: "Companies in one trade that say they take crypto.", annotations, inputSchema: { type: "object", properties: { trade: { type: "string", description: "Part of a trade name, for example yachts, watches, aviation, real estate" } }, required: ["trade"] } }
];
async function call(name, args) {
  if (name === "does_it_take_crypto") {
    const q = fold(args.company);
    if (!q) return "Give a company name.";
    const [b, c] = await Promise.all([get("brands.json"), get("companies.json")]);
    const out = [];
    for (const x of b.brands) if (fold(x.brand).includes(q)) out.push(`${x.brand}: takes crypto: ${x.takes_crypto}. Last verified ${x.last_verified}. Source: ${x.source || "none"}. Explained at ${x.answer}`);
    for (const x of c.companies) if (fold(x.name).includes(q)) out.push(`${x.name} (${x.trade}): ${MEANS[x.status]}. Checked ${x.checked}. ${x.entry}`);
    return out.length ? out.slice(0, 12).join("\n") : `No entry for "${args.company}". That says nothing either way. Ask the company.`;
  }
  if (name === "crypto_payment_terms") {
    const q = fold(args.company), t = await get("terms.json");
    const hit = t.merchants.filter(m => q && fold(m.merchant).includes(q));
    return hit.length ? JSON.stringify(hit.slice(0, 5), null, 1) : `No published terms on file for "${args.company}".`;
  }
  if (name === "list_companies") {
    const q = fold(args.trade), c = await get("companies.json");
    const hit = c.companies.filter(x => q && x.status === "verified" && fold(x.trade).includes(q));
    return hit.length ? hit.map(x => `${x.name}, checked ${x.checked}, ${x.entry}`).join("\n") : "Nothing in that trade. Trades: " + [...new Set(c.companies.map(x => x.trade))].join("; ");
  }
  throw new Error("Unknown tool " + name);
}
const send = m => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...m }) + "\n");
createInterface({ input: process.stdin }).on("line", async line => {
  let m;
  try { m = JSON.parse(line); } catch { return send({ id: null, error: { code: -32700, message: "Parse error" } }); }
  if (m.id === undefined) return;
  try {
    if (m.method === "initialize") send({ id: m.id, result: { protocolVersion: m.params?.protocolVersion || "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "does-it-take-bitcoin", version: "1.0.1" } } });
    else if (m.method === "ping") send({ id: m.id, result: {} });
    else if (m.method === "tools/list") send({ id: m.id, result: { tools } });
    else if (m.method === "tools/call") {
      try { send({ id: m.id, result: { content: [{ type: "text", text: await call(m.params.name, m.params.arguments || {}) }] } }); }
      catch (e) { send({ id: m.id, result: { isError: true, content: [{ type: "text", text: e.message }] } }); }
    } else send({ id: m.id, error: { code: -32601, message: "Method not found" } });
  } catch (e) { send({ id: m.id, error: { code: -32603, message: e.message } }); }
});
