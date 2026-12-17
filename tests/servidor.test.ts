import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

async function withServer(fn: (base: string) => Promise<void>): Promise<void> {
  const server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try { await fn("http://127.0.0.1:" + port); }
  finally { server.close(); }
}

test("health, demo and page respond locally", async () => {
  await withServer(async (base) => {
    const health = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1365", porta: 13650 });
    const demo = await (await fetch(base + "/api/demo")).json();
    assert.equal(demo.count, 8);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes("ara1365-lang"));
  });
});

test("POST /api/curate curates and rejects invalid input", async () => {
  await withServer(async (base) => {
    const ok = await fetch(base + "/api/curate", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ capacity: 1, items: [{ name: "x", festival: "f",
        region: "r", year: 2001, type: "banner", condition: 9, significance: 9, rarity: 9 }] }),
    });
    assert.equal(ok.status, 200);
    assert.equal((await ok.json()).selected.length, 1);
    const bad = await fetch(base + "/api/curate", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ items: [] }),
    });
    assert.equal(bad.status, 400);
  });
});
