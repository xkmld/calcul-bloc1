import { tx } from '../../i18n/lang';
import type { Generator, Problem } from './types';
import { polyTex } from '../../core/format';
import { Plot } from '../../core/Plot';
import type { Rng } from '../../core/random';

const YES_NO = [tx('Sí', 'Sí'), tx('No', 'No')];
const Q = tx('¿Garantiza el teorema de Bolzano una raíz en el intervalo?', 'Garanteix el teorema de Bolzano una arrel a l’interval?');
const sg = (v: number) => (v > 0 ? '> 0' : '< 0');

type Fam = { tex: string; f: (x: number) => number; a: number; b: number; aTex: string; bTex: string; gaTex: string; gbTex: string; note: { es: string; ca: string } };

function polyFam(rng: Rng): Fam {
  const deg = rng.pick([2, 3]);
  const cs = deg === 3 ? [rng.pick([-1, 1, 2]), rng.int(-3, 3), rng.int(-4, 4), rng.int(-5, 5)] : [rng.pick([-2, -1, 1, 2]), rng.int(-4, 4), rng.int(-6, 6)];
  const f = (x: number) => cs.reduce((s, c) => s * x + c, 0);
  const a = rng.int(-3, 2), b = a + rng.pick([1, 1, 2]);
  return { tex: polyTex(cs), f, a, b, aTex: String(a), bTex: String(b), gaTex: String(f(a)), gbTex: String(f(b)), note: tx('$g$ es un polinomio: continua en $\\mathbb{R}$.', '$g$ és un polinomi: contínua a $\\mathbb{R}$.') };
}

function transFam(rng: Rng): Fam {
  const k = rng.pick(['exp', 'sin', 'cos'] as const);
  const p = rng.intNZ(-3, 3), q = rng.int(-3, 3);
  const lin = polyTex([p, q]);
  if (k === 'exp') {
    const a = rng.pick([-1, 0]), b = a + 1;
    const f = (x: number) => Math.exp(x) + p * x + q;
    const eT = (x: number) => (x === 1 ? 'e' : 'e^{-1}');
    const gT = (x: number) => (x === 0 ? String(1 + q) : `${eT(x)} ${p * x + q >= 0 ? '+' : '-'} ${Math.abs(p * x + q)}`);
    return {
      tex: `e^x ${lin.startsWith('-') ? '' : '+ '}${lin}`, f, a, b, aTex: String(a), bTex: String(b),
      gaTex: gT(a), gbTex: gT(b),
      note: tx('Suma de $e^x$ y un polinomio: continua en $\\mathbb{R}$.', 'Suma de $e^x$ i un polinomi: contínua a $\\mathbb{R}$.'),
    };
  }
  const trig = k;
  const b = rng.pick([Math.PI / 2, Math.PI]);
  const bTex = b === Math.PI ? '\\pi' : '\\frac{\\pi}{2}';
  const f = (x: number) => (trig === 'sin' ? Math.sin(x) : Math.cos(x)) + p * x + q;
  const t0 = trig === 'sin' ? 0 : 1, tb = trig === 'sin' ? (b === Math.PI ? 0 : 1) : (b === Math.PI ? -1 : 0);
  const ap = Math.abs(p) === 1 ? '' : String(Math.abs(p));
  const pb = (p < 0 ? '-' : '') + (b === Math.PI ? `${ap}\\pi` : `\\frac{${ap}\\pi}{2}`);
  return {
    tex: `\\${trig} x ${lin.startsWith('-') ? '' : '+ '}${lin}`, f, a: 0, b, aTex: '0', bTex,
    gaTex: String(t0 + q), gbTex: `${tb + q !== 0 ? tb + q + ' ' : ''}${p > 0 && tb + q !== 0 ? '+ ' : ''}${pb}`,
    note: tx(`Suma de $\\${trig} x$ y un polinomio: continua en $\\mathbb{R}$.`, `Suma de $\\${trig} x$ i un polinomi: contínua a $\\mathbb{R}$.`),
  };
}

function signCheck(rng: Rng, level: number): Problem {
  let fam: Fam;
  const wantYes = rng.bool(0.65);
  for (let i = 0; ; i++) {
    fam = level === 1 ? polyFam(rng) : transFam(rng);
    const ga = fam.f(fam.a), gb = fam.f(fam.b);
    if (Math.abs(ga) < 1e-9 || Math.abs(gb) < 1e-9) continue;
    if ((ga * gb < 0) === wantYes || i > 40) break;
  }
  const { tex, f, a, b, aTex, bTex, gaTex, gbTex, note } = fam;
  const ga = f(a), gb = f(b), yes = ga * gb < 0;
  const iv = `[${aTex}, ${bTex}]`;
  return {
    statement: tx(`Sea $g(x) = ${tex}$ en el intervalo $${iv}$. Calcula $g(${aTex})$, $g(${bTex})$ y decide si Bolzano asegura una raíz de $g$ en $(${aTex}, ${bTex})$.`, `Sigui $g(x) = ${tex}$ a l’interval $${iv}$. Calcula $g(${aTex})$, $g(${bTex})$ i decideix si Bolzano assegura una arrel de $g$ a $(${aTex}, ${bTex})$.`),
    fields: [
      { kind: 'number', prefixTex: `g(${aTex}) =`, want: ga, wantTex: gaTex },
      { kind: 'number', prefixTex: `g(${bTex}) =`, want: gb, wantTex: gbTex },
      { kind: 'choice', label: Q, options: YES_NO, want: yes ? 0 : 1 },
    ],
    steps: [
      note,
      tx(`$$g(${aTex}) = ${gaTex} ${Number.isInteger(ga) ? '' : `\\approx ${ga.toFixed(3)}`} ${sg(ga)}, \\qquad g(${bTex}) = ${gbTex} ${Number.isInteger(gb) ? '' : `\\approx ${gb.toFixed(3)}`} ${sg(gb)}$$`, `$$g(${aTex}) = ${gaTex} ${Number.isInteger(ga) ? '' : `\\approx ${ga.toFixed(3)}`} ${sg(ga)}, \\qquad g(${bTex}) = ${gbTex} ${Number.isInteger(gb) ? '' : `\\approx ${gb.toFixed(3)}`} ${sg(gb)}$$`),
      yes
        ? tx(`Signos **opuestos** y $g$ continua en $${iv}$: por Bolzano **sí** existe $c \\in (${aTex}, ${bTex})$ con $g(c) = 0$.`, `Signes **oposats** i $g$ contínua a $${iv}$: per Bolzano **sí** que existeix $c \\in (${aTex}, ${bTex})$ amb $g(c) = 0$.`)
        : tx(`Mismo signo: Bolzano **no** garantiza nada (podría haber un número par de raíces o ninguna).`, `Mateix signe: Bolzano **no** garanteix res (hi podria haver un nombre parell d’arrels o cap).`),
      <Plot xr={[a - 1, b + 1]} yr={[Math.min(ga, gb, 0) - 3, Math.max(ga, gb, 0) + 3]} fns={[{ f, label: 'y = g(x)' }]} shadeX={[{ a, b }]} points={[{ x: a, y: ga }, { x: b, y: gb }]} />,
    ],
  };
}

function locate(rng: Rng): Problem {
  let p = 0, q = 0, g = (x: number) => x;
  let ns: number[] = [];
  for (let it = 0; ; it++) {
    p = rng.int(-12, 3); q = rng.int(-8, 8);
    if (it > 500) { p = -3; q = -1; }
    g = (x: number) => x ** 3 + p * x + q;
    const disc = -4 * p ** 3 - 27 * q * q;
    if (disc === 0) continue;
    const nRoots = disc > 0 ? 3 : 1;
    let ok = g(-5) < 0 && g(5) > 0;
    ns = [];
    for (let n = -5; n < 5; n++) {
      if (g(n) === 0) ok = false;
      if (g(n) * g(n + 1) < 0) ns.push(n);
    }
    if (ok && ns.length === nRoots && (nRoots === 3 || rng.bool(0.3) || it > 500)) break;
  }
  const tex = polyTex([1, 0, p, q]);
  const xs = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  return {
    statement: tx(`La ecuación $${tex} = 0$ tiene todas sus raíces reales en $(-4, 4)$. Usando Bolzano con enteros, ¿en qué intervalos $(n, n+1)$ hay raíz? Escribe los valores de $n$.`, `L’equació $${tex} = 0$ té totes les arrels reals a $(-4, 4)$. Fent servir Bolzano amb enters, a quins intervals $(n, n+1)$ hi ha arrel? Escriu els valors de $n$.`),
    fields: [{ kind: 'list', label: tx('Valores de $n$ (separados por comas):', 'Valors de $n$ (separats per comes):'), want: ns, wantTex: ns.join(',\\ ') }],
    steps: [
      tx(`$g(x) = ${tex}$ es continua. Tabla de valores: $$\\begin{array}{c|${'c'.repeat(xs.length)}} x & ${xs.join(' & ')} \\\\ \\hline g(x) & ${xs.map((x) => g(x)).join(' & ')} \\end{array}$$`, `$g(x) = ${tex}$ és contínua. Taula de valors: $$\\begin{array}{c|${'c'.repeat(xs.length)}} x & ${xs.join(' & ')} \\\\ \\hline g(x) & ${xs.map((x) => g(x)).join(' & ')} \\end{array}$$`),
      tx(`Cambios de signo en: ${ns.map((n) => `$[${n}, ${n + 1}]$`).join(', ')}. Por Bolzano hay una raíz en cada uno.`, `Canvis de signe a: ${ns.map((n) => `$[${n}, ${n + 1}]$`).join(', ')}. Per Bolzano hi ha una arrel a cadascun.`),
      tx(ns.length === 3 ? 'Un polinomio de grado 3 tiene como mucho 3 raíces: ya las tenemos todas.' : 'Solo hay un cambio de signo (y la función no vuelve a cortar el eje en $(-4,4)$): una única raíz real.', ns.length === 3 ? 'Un polinomi de grau 3 té com a molt 3 arrels: ja les tenim totes.' : 'Només hi ha un canvi de signe (i la funció no torna a tallar l’eix a $(-4,4)$): una única arrel real.'),
      <Plot xr={[-5, 5]} yr={[-20, 20]} fns={[{ f: g, label: 'y = g(x)' }]} shadeX={ns.map((n) => ({ a: n, b: n + 1 }))} />,
    ],
  };
}

export const bolzanoGen: Generator = {
  id: 'bolzano', block: 1, ex: [1, 2, 3],
  title: tx('Teorema de Bolzano', 'Teorema de Bolzano'),
  desc: tx('Comprobar el cambio de signo y localizar raíces en intervalos.', 'Comprovar el canvi de signe i localitzar arrels en intervals.'),
  gen: (rng, level) => (level === 3 ? locate(rng) : signCheck(rng, level)),
};
