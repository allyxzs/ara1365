<p align="center"><img src="assets/demo.gif" alt="ARA 1365 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1365 logo" width="120"></p>

# ARA 1365 — Curador de Festas Populares

**Uma vitrine de festa que seleciona e contextualiza um acervo de festas populares.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1365/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1365 faz a curadoria de acervos de festas populares: cada item (estandarte, máscara, fantasia, tambor…) recebe uma nota curatorial de significado, raridade e estado; o curador seleciona um conjunto de exposição dentro da sua capacidade mantendo diversidade de festas, sinaliza conservação urgente e resume o acervo por festa, região e tipo — offline, com seus dados em casa.

- Vitrine com bandeirinhas fúcsia, cartões de galeria e peças selecionadas em destaque
- Nota curatorial (significado ×5 + raridade ×3 + estado ×2) e faixas de prioridade
- Seleção com diversidade dentro de um limite de capacidade
- Alertas de conservação urgente e resumos por festa / região / tipo
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 1365](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript no Node 22+ (type stripping), zero dependências)

```bash
./bin/ara1365 demo
./bin/ara1365 curate exemplo/acervo.json
./bin/ara1365 grafico assets/grafico.svg
./bin/ara1365 serve   # http://127.0.0.1:13650
make check
```

## Demo determinística

```text
ARA 1365 — Popular Festivals Curator (demo, 2026-12-17)
- Máscara do Boi               Bumba Meu Boi    score  87 essential  [selected]
- Coroa da Congada             Congada          score  85 essential  [selected]
- Estandarte de São João       Festa Junina     score  81 essential  [selected]
- Tambor de Maracatu           Maracatu         score  81 essential  [selected]
- Bandeira do Divino           Festa do Divino  score  75 strong     [selected] [urgent conservation]
- Fantasia de porta-bandeira   Carnaval         score  75 strong    
- Escudo da Cavalhada          Cavalhada        score  67 strong    
- Lanterna de papel junina     Festa Junina     score  50 supporting
8 items · 5/5 selected · mean score 75.1 · urgent: Bandeira do Divino
```

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-17), totalmente offline. `{"capacity":5,"items":[{...}]}` com significance/rarity/condition 0–10.

## API local

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1365","porta":13650}` |
| GET | `/api/demo` | demo determinística |
| POST | `/api/curate` | curar `{"capacity":...,"items":[...]}` |

## Testes

```bash
make test
make check   # testes + diff do gráfico byte a byte + demo + exemplo
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

As notas vêm dos números que você fornece; o curador não avalia valor, autenticidade nem propriedade, e a seleção é um apoio de planejamento — decisões reais de exposição e conservação são da comunidade e de profissionais qualificados. Os itens da demo são fictícios.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
