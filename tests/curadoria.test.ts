import { test } from "node:test";
import assert from "node:assert/strict";
import { curate, executarDemo, scoreOf, ErroCuradoria } from "../src/curadoria.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("score weights significance, rarity and condition", () => {
  const item = { name: "x", festival: "f", region: "r", year: 2000, type: "banner",
    condition: 10, significance: 10, rarity: 10 };
  assert.equal(scoreOf(item), 100);
  assert.equal(scoreOf({ ...item, condition: 0, significance: 0, rarity: 0 }), 0);
});

test("demo selects 5 of 8 with the Boi mask on top", () => {
  const s = executarDemo();
  assert.equal(s.count, 8);
  assert.equal(s.selected.length, 5);
  assert.equal(s.items[0].name, "Máscara do Boi");
  assert.equal(s.items[0].score, 87);
  assert.equal(s.items[0].priority, "essential");
});

test("urgent conservation flags condition below 5", () => {
  const s = executarDemo();
  assert.deepEqual(s.urgent, ["Bandeira do Divino"]);
});

test("selection respects capacity and festival diversity cap", () => {
  const items = Array.from({ length: 6 }, (_, i) => ({
    name: "junina-" + i, festival: "Festa Junina", region: "Nordeste",
    year: 2000, type: "banner", condition: 10, significance: 10 - i * 0.1, rarity: 10,
  }));
  items.push({ name: "boi", festival: "Bumba Meu Boi", region: "Maranhão",
    year: 2000, type: "mask", condition: 5, significance: 5, rarity: 5 });
  const s = curate({ capacity: 4, items });
  assert.equal(s.selected.length, 4);
  assert.ok(s.selected.includes("boi"), "diversity: other festival enters before 4th junina");
});

test("summaries group by festival, region and type", () => {
  const s = executarDemo();
  assert.equal(s.by_festival["Festa Junina"], 2);
  assert.equal(s.by_region["Goiás"], 2);
  assert.equal(s.by_type["banner"], 2);
  assert.ok(s.mean_score > 60 && s.mean_score < 80);
});

test("validation rejects bad input", () => {
  assert.throws(() => curate({ capacity: 2, items: [] }), ErroCuradoria);
  assert.throws(() => curate({ capacity: 0, items: [{}] }), ErroCuradoria);
  assert.throws(() => curate({ items: [{ name: "x", festival: "f", region: "r",
    year: 2000, type: "t", condition: 11, significance: 5, rarity: 5 }] }), ErroCuradoria);
  assert.throws(() => curate("nope"), ErroCuradoria);
});

test("chart is deterministic SVG with selected highlight", () => {
  const a = gerarGrafico();
  assert.equal(a, gerarGrafico());
  assert.ok(a.startsWith("<svg") && a.includes("Máscara do Boi") && a.includes("#e93fd8"));
});
