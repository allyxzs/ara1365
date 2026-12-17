// curadoria.ts — core of ARA 1365 Popular Festivals Curator.
// Pure functions over the collection you describe; no I/O, no network.

export interface Item {
  name: string;
  festival: string;
  region: string;
  year: number;
  type: string;
  condition: number;    // 0..10, 10 = pristine
  significance: number; // 0..10, cultural weight
  rarity: number;       // 0..10
}

export interface ScoredItem extends Item {
  score: number;      // significance*5 + rarity*3 + condition*2 (0..100)
  priority: "essential" | "strong" | "supporting";
  age: number;        // years since `year`, reference 2026
  urgent: boolean;    // condition < 5
  selected: boolean;
}

export interface Summary {
  count: number;
  capacity: number;
  items: ScoredItem[];
  selected: string[];
  urgent: string[];
  mean_score: number;
  by_festival: Record<string, number>;
  by_region: Record<string, number>;
  by_type: Record<string, number>;
}

export class ErroCuradoria extends Error {}

const REFERENCE_YEAR = 2026;

function checkScore(label: string, v: unknown): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < 0 || v > 10) {
    throw new ErroCuradoria(label + " must be a number 0..10");
  }
  return v;
}

function parseItem(raw: unknown, i: number): Item {
  if (typeof raw !== "object" || raw === null) {
    throw new ErroCuradoria("items[" + i + "] must be an object");
  }
  const o = raw as Record<string, unknown>;
  for (const k of ["name", "festival", "region", "type"]) {
    if (typeof o[k] !== "string" || (o[k] as string).trim() === "") {
      throw new ErroCuradoria("items[" + i + "]." + k + " must be a non-empty string");
    }
  }
  if (typeof o.year !== "number" || !Number.isInteger(o.year) || o.year < 1500 || o.year > REFERENCE_YEAR) {
    throw new ErroCuradoria("items[" + i + "].year must be an integer 1500.." + REFERENCE_YEAR);
  }
  return {
    name: o.name as string, festival: o.festival as string,
    region: o.region as string, type: o.type as string, year: o.year,
    condition: checkScore("items[" + i + "].condition", o.condition),
    significance: checkScore("items[" + i + "].significance", o.significance),
    rarity: checkScore("items[" + i + "].rarity", o.rarity),
  };
}

export function parseInput(raw: unknown): { capacity: number; items: Item[] } {
  if (typeof raw !== "object" || raw === null) {
    throw new ErroCuradoria("input must be an object {capacity, items}");
  }
  const o = raw as Record<string, unknown>;
  const itemsRaw = Array.isArray(o.items) ? o.items : null;
  if (!itemsRaw || itemsRaw.length === 0) {
    throw new ErroCuradoria("items must be a non-empty array");
  }
  const capacity = o.capacity === undefined ? Math.min(5, itemsRaw.length) : o.capacity;
  if (typeof capacity !== "number" || !Number.isInteger(capacity) || capacity < 1) {
    throw new ErroCuradoria("capacity must be a positive integer");
  }
  return { capacity, items: itemsRaw.map(parseItem) };
}

export function scoreOf(item: Item): number {
  return Math.round((item.significance * 5 + item.rarity * 3 + item.condition * 2) * 100) / 100;
}

function priorityOf(score: number): ScoredItem["priority"] {
  return score >= 80 ? "essential" : score >= 60 ? "strong" : "supporting";
}

function countBy(items: ScoredItem[], key: "festival" | "region" | "type"): Record<string, number> {
  const out: Record<string, number> = {};
  for (const it of items) out[it[key]] = (out[it[key]] ?? 0) + 1;
  return Object.fromEntries(Object.entries(out).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])));
}

export function curate(raw: unknown): Summary {
  const { capacity, items } = parseInput(raw);
  const scored: ScoredItem[] = items.map((it) => {
    const score = scoreOf(it);
    return {
      ...it, score, priority: priorityOf(score),
      age: REFERENCE_YEAR - it.year, urgent: it.condition < 5, selected: false,
    };
  }).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));

  // Diversity-aware selection: first pass caps each festival at
  // max(2, ceil(capacity/2)); second pass fills remaining slots by score.
  const capPerFestival = Math.max(2, Math.ceil(capacity / 2));
  const perFestival: Record<string, number> = {};
  let picked = 0;
  for (const it of scored) {
    if (picked >= capacity) break;
    if ((perFestival[it.festival] ?? 0) >= capPerFestival) continue;
    it.selected = true;
    perFestival[it.festival] = (perFestival[it.festival] ?? 0) + 1;
    picked++;
  }
  for (const it of scored) {
    if (picked >= capacity) break;
    if (!it.selected) { it.selected = true; picked++; }
  }

  const mean = scored.reduce((acc, it) => acc + it.score, 0) / scored.length;
  return {
    count: scored.length, capacity,
    items: scored,
    selected: scored.filter((i) => i.selected).map((i) => i.name),
    urgent: scored.filter((i) => i.urgent).map((i) => i.name),
    mean_score: Math.round(mean * 100) / 100,
    by_festival: countBy(scored, "festival"),
    by_region: countBy(scored, "region"),
    by_type: countBy(scored, "type"),
  };
}

export const DEMO_INPUT = {
  capacity: 5,
  items: [
    {
        "name": "Estandarte de São João",
        "festival": "Festa Junina",
        "region": "Nordeste",
        "year": 1978,
        "type": "banner",
        "condition": 6,
        "significance": 9,
        "rarity": 8
    },
    {
        "name": "Máscara do Boi",
        "festival": "Bumba Meu Boi",
        "region": "Maranhão",
        "year": 1985,
        "type": "mask",
        "condition": 5,
        "significance": 10,
        "rarity": 9
    },
    {
        "name": "Fantasia de porta-bandeira",
        "festival": "Carnaval",
        "region": "Rio de Janeiro",
        "year": 1999,
        "type": "costume",
        "condition": 7,
        "significance": 8,
        "rarity": 7
    },
    {
        "name": "Coroa da Congada",
        "festival": "Congada",
        "region": "Minas Gerais",
        "year": 1962,
        "type": "regalia",
        "condition": 5,
        "significance": 9,
        "rarity": 10
    },
    {
        "name": "Bandeira do Divino",
        "festival": "Festa do Divino",
        "region": "Goiás",
        "year": 1970,
        "type": "banner",
        "condition": 3,
        "significance": 9,
        "rarity": 8
    },
    {
        "name": "Lanterna de papel junina",
        "festival": "Festa Junina",
        "region": "Nordeste",
        "year": 2005,
        "type": "lantern",
        "condition": 8,
        "significance": 5,
        "rarity": 3
    },
    {
        "name": "Tambor de Maracatu",
        "festival": "Maracatu",
        "region": "Pernambuco",
        "year": 1988,
        "type": "instrument",
        "condition": 6,
        "significance": 9,
        "rarity": 8
    },
    {
        "name": "Escudo da Cavalhada",
        "festival": "Cavalhada",
        "region": "Goiás",
        "year": 1994,
        "type": "regalia",
        "condition": 7,
        "significance": 7,
        "rarity": 6
    }
],
};

export function executarDemo(): Summary {
  return curate(DEMO_INPUT);
}
