// grafico.ts — deterministic SVG chart of the demo curatorial scores.
import { executarDemo } from "./curadoria.ts";

export function gerarGrafico(): string {
  const s = executarDemo();
  const h = 110 + s.items.length * 46;
  let out = '<svg xmlns="http://www.w3.org/2000/svg" width="860" height="' + h +
    '" viewBox="0 0 860 ' + h + '">\n<rect width="860" height="' + h + '" fill="#150716"/>\n' +
    '<text x="36" y="48" font-family="sans-serif" font-size="26" font-weight="bold" fill="#fdf2fb">ARA 1365 — curatorial score</text>\n';
  s.items.forEach((it, i) => {
    const y = 84 + i * 46;
    const bw = Math.round(it.score / 100 * 360);
    const fill = it.selected ? "#e93fd8" : "#8b5cf6";
    out += '<text x="36" y="' + (y + 17) + '" font-family="sans-serif" font-size="16" fill="#efc3ea">' +
      it.name + '</text>\n<rect x="360" y="' + y + '" width="' + bw + '" height="22" rx="11" fill="' + fill + '"/>\n' +
      '<text x="' + (372 + bw) + '" y="' + (y + 17) + '" font-family="sans-serif" font-size="16" font-weight="bold" fill="#fdf2fb">' +
      it.score.toFixed(0) + "</text>\n";
  });
  return out + "</svg>\n";
}
