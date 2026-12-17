<p align="center"><img src="assets/demo.gif" alt="ARA 1365 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1365 logo" width="120"></p>

# ARA 1365 — Curador de Fiestas Populares

**Una vitrina de fiesta que selecciona y contextualiza un acervo de fiestas populares.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1365/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1365 cura acervos de fiestas populares: cada pieza (estandarte, máscara, traje, tambor…) recibe una nota curatorial de significado, rareza y estado; el curador selecciona un conjunto de exposición dentro de tu capacidad manteniendo diversidad de fiestas, señala conservación urgente y resume el acervo por fiesta, región y tipo — sin conexión, con tus datos en casa.

- Vitrina con banderines fucsia, tarjetas de galería y piezas seleccionadas destacadas
- Nota curatorial (significado ×5 + rareza ×3 + estado ×2) y bandas de prioridad
- Selección con diversidad dentro de un límite de capacidad
- Alertas de conservación urgente y resúmenes por fiesta / región / tipo
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1365](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. Solo biblioteca estándar. (TypeScript en Node 22+ (type stripping), cero dependencias)

```bash
./bin/ara1365 demo
./bin/ara1365 curate exemplo/acervo.json
./bin/ara1365 grafico assets/grafico.svg
./bin/ara1365 serve   # http://127.0.0.1:13650
make check
```

## Demo determinista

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

## Ejemplo de entrada

Consulta [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión. `{"capacity":5,"items":[{...}]}` con significance/rarity/condition 0–10.

## API local

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1365","porta":13650}` |
| GET | `/api/demo` | demo determinista |
| POST | `/api/curate` | curar `{"capacity":...,"items":[...]}` |

## Pruebas

```bash
make test
make check   # pruebas + diff del gráfico byte a byte + demo + ejemplo
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Las notas vienen de los números que aportas; el curador no valora precio, autenticidad ni propiedad, y la selección es un apoyo de planificación — las decisiones reales de exposición y conservación son de la comunidad y de profesionales cualificados. Las piezas de la demo son ficticias.

## Licencia

MIT © 2026 allyxzs. Consulta [LICENSE](LICENSE).
