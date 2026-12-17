// main.ts — CLI of ARA 1365 Popular Festivals Curator.
//   bin/ara1365 demo | curate exemplo/acervo.json | grafico [out.svg]
//   bin/ara1365 serve | --version   [--lang en|pt|es]
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { curate, executarDemo, ErroCuradoria } from "./curadoria.ts";
import type { Summary } from "./curadoria.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

const TITLES: Record<string, string> = {
  en: "ARA 1365 — Popular Festivals Curator (demo, 2026-12-17)",
  pt: "ARA 1365 — Curador de Festas Populares (demo, 2026-12-17)",
  es: "ARA 1365 — Curador de Fiestas Populares (demo, 2026-12-17)",
};

export function relatorio(s: Summary, lang = "en"): string {
  const lines = [TITLES[lang] ?? TITLES.en];
  for (const it of s.items) {
    lines.push("- " + it.name.padEnd(28) + " " + it.festival.padEnd(16) +
      " score " + it.score.toFixed(0).padStart(3) + " " + it.priority.padEnd(10) +
      (it.selected ? " [selected]" : "") + (it.urgent ? " [urgent conservation]" : ""));
  }
  lines.push(s.count + " items · " + s.selected.length + "/" + s.capacity +
    " selected · mean score " + s.mean_score.toFixed(1) +
    " · urgent: " + (s.urgent.join(", ") || "none"));
  return lines.join("\n");
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  const langIdx = rest.indexOf("--lang");
  const lang = langIdx >= 0 && ["pt", "es"].includes(rest[langIdx + 1]) ? rest[langIdx + 1] : "en";
  try {
    if (cmd === "--version" || cmd === "version") {
      console.log("ara1365 " + VERSAO);
    } else if (cmd === undefined || cmd === "demo") {
      console.log(relatorio(executarDemo(), lang));
    } else if (cmd === "curate" || cmd === "curar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== lang);
      if (!file) throw new ErroCuradoria("usage: ara1365 curate exemplo/acervo.json");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroCuradoria("could not read JSON from " + file + ": " + (e as Error).message); }
      console.log(relatorio(curate(parsed), lang));
    } else if (cmd === "grafico") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, gerarGrafico()); console.log("wrote " + file); }
      else process.stdout.write(gerarGrafico());
    } else if (cmd === "serve") {
      servir(PORTA_PADRAO);
    } else {
      console.error("commands: demo | curate <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]");
      return 2;
    }
    return 0;
  } catch (e) {
    console.error("error: " + (e instanceof Error ? e.message : String(e)));
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
