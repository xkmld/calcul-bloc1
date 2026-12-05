# Bloc 1 · Límits i continuïtat (Bloque 1) — web interactiva

Web 100 % frontend (Vite + React + TypeScript) con:

- **Exercicis / Ejercicios**: los 12 ejercicios del Bloque 1 tal cual (Bolzano, límites laterales, continuidad, cálculo de límites y recta tangente), resueltos paso a paso
  (botón «Pas següent» para revelarlos uno a uno), con gráficas, tablas de valores laterales y
  un widget de bisección (Bolzano). Cada apartado tiene una caja «Intenta-ho tu» que corrige la respuesta.
- **Generador**: 7 tipos de ejercicio con casos infinitos en 3 niveles. Cada caso tiene semilla
  (`#/gen/limInf?seed=1234&level=2`) para poder repetirlo o compartirlo.
- **Pràctica / Práctica**: examen aleatorio con nota final.
- Idiomas **català / castellano** (botón CA/ES), tema claro/oscuro, **modo presentación** (tecla `P`).

## Uso

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # tests de los correctores y de todos los generadores
npm run build    # genera dist/ (estático, se puede subir a GitHub Pages / Netlify tal cual)
```

## Cómo escribir respuestas

| Tipo | Ejemplos válidos |
|---|---|
| Intervalos | `(-inf,-2] U [2/3, inf)` · `R` · `∅` · `]2,5[` · `{3}` |
| Expresiones | `3x+9` · `sqrt(3x^2+3)` · `|3x-2|` · `y = -9/2 x - 21/2` |
| Números | `2-sqrt(3)` · `31pi/36` · `ln 2` · `log(2+sqrt(3), 4)` · `log_5(7)` |
| Listas | `pi/6, 5pi/6, 3pi/2` · `x = 1, x = -2` · `∅` |
| Puntos | `(1, -2)` |
| Límites | `3/2` · `inf` · `-inf` · `e^(-30)` · `∄` / `no existe` |

La corrección no compara texto: compara **conjuntos** (intervalos) y **valores numéricos**
(las expresiones se evalúan en muchos puntos), así que cualquier forma equivalente es correcta.

## Estructura (plantilla para los siguientes bloques)

```
src/
  core/          ← reutilizable: Tex, Plot, NumberLine, SignTable, UnitCircle, StepReveal,
                   MathInput, AnswerBox, parsers (parse/), fracciones, RNG con semilla
  i18n/          ← idioma (CA/ES) y textos de la interfaz
  content/
    exercises/   ← enunciados + soluciones de este bloque (agrupadas por temas)
    generators/  ← generadores de casos de este bloque
  pages/         ← Inicio, Ejercicio, Generador, Práctica
```

Para otro bloque: copiar la carpeta, cambiar `content/` y los títulos de `i18n/ui.ts`.
El progreso se guarda en `localStorage` con una clave propia del bloque (`core/progress.ts`).
