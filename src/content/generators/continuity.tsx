import { tx } from '../../i18n/lang';
import type { Generator, Problem } from './types';
import type { Field } from '../../core/AnswerBox';
import { F, ftex, val } from '../../core/frac';
import { polyTex } from '../../core/format';
import { iv, setTex, type Interval } from '../../core/parse/intervals';
import { Plot } from '../../core/Plot';
import { NumberLine } from '../../core/NumberLine';
import type { Rng } from '../../core/random';
import { limValTex, xm } from './util';

const sn = (n: number) => (n >= 0 ? `+ ${n}` : `- ${-n}`);
const cf = (n: number) => (n === 1 ? '' : n === -1 ? '-' : String(n));

const LEFT = tx('Límite por la izquierda:', 'Límit per l’esquerra:');
const RIGHT = tx('Límite por la derecha:', 'Límit per la dreta:');
const BOTH = tx('Límite (si no existe, ∄):', 'Límit (si no existeix, ∄):');
const inf = (s: number) => (s > 0 ? Infinity : -Infinity);

function latFields(l: number | null, r: number | null, lt?: string, rt?: string): Field[] {
  const both = l !== null && r !== null && l === r ? l : null;
  return [
    { kind: 'limit', label: LEFT, want: l, wantTex: limValTex(l, lt) },
    { kind: 'limit', label: RIGHT, want: r, wantTex: limValTex(r, rt) },
    { kind: 'limit', label: BOTH, want: both, wantTex: limValTex(both, both === l ? lt : rt) },
  ];
}

const conclude = (l: number | null, r: number | null) =>
  l === r
    ? tx(`Los laterales coinciden: el límite **existe** y vale $${limValTex(l)}$.`, `Els laterals coincideixen: el límit **existeix** i val $${limValTex(l)}$.`)
    : tx('Los laterales son distintos: el límite **no existe**.', 'Els laterals són diferents: el límit **no existeix**.');

/** c / (x-a)^k */
function ratLat(rng: Rng): Problem {
  const a = rng.int(-4, 4), c = rng.intNZ(-6, 6), k = rng.pick([1, 1, 2]);
  const den = k === 1 ? `${xm(a)}` : `(${xm(a)})^2`;
  const f = (x: number) => c / (x - a) ** k;
  const l = k === 1 ? inf(-c) : inf(c), r = inf(c);
  return {
    statement: tx(`Calcula los límites laterales de $f(x) = \\dfrac{${c}}{${den}}$ en $x = ${a}$.`, `Calcula els límits laterals de $f(x) = \\dfrac{${c}}{${den}}$ a $x = ${a}$.`),
    fields: latFields(l, r),
    steps: [
      tx(`Sustituyendo: $\\frac{${c}}{0}$, el límite es **infinito**; falta el signo.`, `Substituint: $\\frac{${c}}{0}$, el límit és **infinit**; falta el signe.`),
      k === 1
        ? tx(`$x \\to ${a}^-$: $${xm(a)} \\to 0^-$, $\\ \\frac{${c}}{0^-} = ${limValTex(l)}$. $\\quad x \\to ${a}^+$: $\\frac{${c}}{0^+} = ${limValTex(r)}$.`, `$x \\to ${a}^-$: $${xm(a)} \\to 0^-$, $\\ \\frac{${c}}{0^-} = ${limValTex(l)}$. $\\quad x \\to ${a}^+$: $\\frac{${c}}{0^+} = ${limValTex(r)}$.`)
        : tx(`El cuadrado es positivo a los dos lados: $(${xm(a)})^2 \\to 0^+$, así que $\\frac{${c}}{0^+} = ${limValTex(r)}$ por ambos lados.`, `El quadrat és positiu als dos costats: $(${xm(a)})^2 \\to 0^+$, així que $\\frac{${c}}{0^+} = ${limValTex(r)}$ pels dos costats.`),
      conclude(l, r),
      <Plot xr={[a - 5, a + 5]} yr={[-10, 10]} fns={[{ f, label: 'y = f(x)' }]} vlines={[{ x: a }]} />,
    ],
  };
}

/** función a trozos lineal: salto o continua */
function pieceLat(rng: Rng): Problem {
  const a = rng.int(-3, 3);
  const m1 = rng.intNZ(-3, 3), n1 = rng.int(-5, 5), m2 = rng.intNZ(-3, 3);
  const L = m1 * a + n1;
  const n2 = rng.bool(0.4) ? L - m2 * a : rng.int(-5, 5);
  const R = m2 * a + n2;
  const p1 = polyTex([m1, n1]), p2 = polyTex([m2, n2]);
  return {
    statement: tx(`Sea $f(x) = \\begin{cases} ${p1} & \\text{si } x < ${a} \\\\ ${p2} & \\text{si } x \\geq ${a} \\end{cases}$. Calcula los límites laterales en $x = ${a}$.`, `Sigui $f(x) = \\begin{cases} ${p1} & \\text{si } x < ${a} \\\\ ${p2} & \\text{si } x \\geq ${a} \\end{cases}$. Calcula els límits laterals a $x = ${a}$.`),
    fields: latFields(L, R),
    steps: [
      tx(`Por la izquierda ($x < ${a}$) usamos el primer trozo: $\\lim_{x \\to ${a}^-} (${p1}) = ${L}$.`, `Per l’esquerra ($x < ${a}$) fem servir el primer tros: $\\lim_{x \\to ${a}^-} (${p1}) = ${L}$.`),
      tx(`Por la derecha, el segundo: $\\lim_{x \\to ${a}^+} (${p2}) = ${R}$.`, `Per la dreta, el segon: $\\lim_{x \\to ${a}^+} (${p2}) = ${R}$.`),
      L === R
        ? tx(`Coinciden y además $f(${a}) = ${R}$: $f$ es **continua** en $x = ${a}$.`, `Coincideixen i a més $f(${a}) = ${R}$: $f$ és **contínua** a $x = ${a}$.`)
        : tx(`Son distintos: **salto finito** de altura $|${R} - (${L})| = ${Math.abs(R - L)}$, el límite no existe.`, `Són diferents: **salt finit** d’alçada $|${R} - (${L})| = ${Math.abs(R - L)}$, el límit no existeix.`),
      <Plot xr={[a - 5, a + 5]} yr={[Math.min(L, R) - 6, Math.max(L, R) + 6]} fns={[{ f: (x) => m1 * x + n1, domain: [-99, a], label: p1 }, { f: (x) => m2 * x + n2, domain: [a, 99], label: p2 }]} points={[{ x: a, y: L, open: L !== R }, { x: a, y: R }]} />,
    ],
  };
}

/** exponenciales con 1/(x-a) */
function expLat(rng: Rng, level: number): Problem {
  const a = rng.int(-3, 3);
  const e = `\\frac{1}{${xm(a)}}`;
  if (level === 2 || rng.bool(0.4)) {
    const base = rng.pick([2, 3, 5, 'e'] as const);
    const B = base === 'e' ? Math.E : base;
    const s = rng.pick([1, -1]);
    const f = (x: number) => B ** (s / (x - a));
    const l = s > 0 ? 0 : Infinity, r = s > 0 ? Infinity : 0;
    return {
      statement: tx(`Calcula los límites laterales de $f(x) = ${base}^{${s < 0 ? '-' : ''}${e}}$ en $x = ${a}$.`, `Calcula els límits laterals de $f(x) = ${base}^{${s < 0 ? '-' : ''}${e}}$ a $x = ${a}$.`),
      fields: latFields(l, r),
      steps: [
        tx(`Exponente: $x \\to ${a}^-$ da $${s < 0 ? '-' : ''}\\frac{1}{0^-} = ${s > 0 ? '-' : '+'}\\infty$; $\\ x \\to ${a}^+$ da $${s < 0 ? '-' : ''}\\frac{1}{0^+} = ${s > 0 ? '+' : '-'}\\infty$.`, `Exponent: $x \\to ${a}^-$ dona $${s < 0 ? '-' : ''}\\frac{1}{0^-} = ${s > 0 ? '-' : '+'}\\infty$; $\\ x \\to ${a}^+$ dona $${s < 0 ? '-' : ''}\\frac{1}{0^+} = ${s > 0 ? '+' : '-'}\\infty$.`),
        tx(`Base $> 1$: $${base}^{-\\infty} = 0$ y $${base}^{+\\infty} = +\\infty$. Así: izquierda $${limValTex(l)}$, derecha $${limValTex(r)}$.`, `Base $> 1$: $${base}^{-\\infty} = 0$ i $${base}^{+\\infty} = +\\infty$. Així: esquerra $${limValTex(l)}$, dreta $${limValTex(r)}$.`),
        conclude(l, r),
        <Plot xr={[a - 4, a + 4]} yr={[-1, 8]} fns={[{ f, domain: [-99, a - 1e-9], label: 'y = f(x)' }, { f, domain: [a + 1e-9, 99], color: 'var(--c1)' }]} vlines={[{ x: a }]} />,
      ],
    };
  }
  // c / (d + e^{±1/(x-a)})
  const c = rng.intNZ(-6, 6), d = rng.int(1, 4), s = rng.pick([1, -1]);
  const f = (x: number) => c / (d + Math.exp(s / (x - a)));
  const cd = F(c, d);
  const l = s > 0 ? val(cd) : 0, r = s > 0 ? 0 : val(cd);
  const lt = s > 0 ? ftex(cd) : '0', rt = s > 0 ? '0' : ftex(cd);
  return {
    statement: tx(`Calcula los límites laterales de $f(x) = \\dfrac{${c}}{${d} + e^{${s < 0 ? '-' : ''}${e}}}$ en $x = ${a}$.`, `Calcula els límits laterals de $f(x) = \\dfrac{${c}}{${d} + e^{${s < 0 ? '-' : ''}${e}}}$ a $x = ${a}$.`),
    fields: latFields(l, r, lt, rt),
    steps: [
      tx(`El exponente $${s < 0 ? '-' : ''}${e}$ tiende a $${s > 0 ? '-' : '+'}\\infty$ por la izquierda y a $${s > 0 ? '+' : '-'}\\infty$ por la derecha. Recuerda: $e^{-\\infty} = 0$, $e^{+\\infty} = +\\infty$.`, `L’exponent $${s < 0 ? '-' : ''}${e}$ tendeix a $${s > 0 ? '-' : '+'}\\infty$ per l’esquerra i a $${s > 0 ? '+' : '-'}\\infty$ per la dreta. Recorda: $e^{-\\infty} = 0$, $e^{+\\infty} = +\\infty$.`),
      tx(`Donde la exponencial $\\to 0$: $\\frac{${c}}{${d} + 0} = ${ftex(cd)}$. Donde $\\to +\\infty$: $\\frac{${c}}{+\\infty} = 0$.`, `On l’exponencial $\\to 0$: $\\frac{${c}}{${d} + 0} = ${ftex(cd)}$. On $\\to +\\infty$: $\\frac{${c}}{+\\infty} = 0$.`),
      tx(`Izquierda: $${lt}$; derecha: $${rt}$. **Salto finito**, el límite no existe.`, `Esquerra: $${lt}$; dreta: $${rt}$. **Salt finit**, el límit no existeix.`),
      <Plot xr={[a - 5, a + 5]} yr={[-Math.abs(val(cd)) - 2, Math.abs(val(cd)) + 2]} fns={[{ f, domain: [-99, a - 1e-9], label: 'y = f(x)' }, { f, domain: [a + 1e-9, 99], color: 'var(--c1)' }]} vlines={[{ x: a }]} />,
    ],
  };
}

export const lateralGen: Generator = {
  id: 'lateral', block: 2, ex: [4],
  title: tx('Límites laterales', 'Límits laterals'),
  desc: tx('Cocientes $\\frac{k}{0}$, funciones a trozos y exponenciales con $\\frac{1}{x-a}$.', 'Quocients $\\frac{k}{0}$, funcions a trossos i exponencials amb $\\frac{1}{x-a}$.'),
  gen: (rng, level) => (level === 1 ? (rng.bool() ? ratLat(rng) : pieceLat(rng)) : level === 2 ? rng.pick([ratLat, pieceLat, (r: Rng) => expLat(r, 2)])(rng) : expLat(rng, 3)),
};

/* ---------------- Dominio de continuidad ---------------- */

const minus = (pts: number[], texs: string[]): Interval[] => {
  const idx = pts.map((_, i) => i).sort((i, j) => pts[i] - pts[j]);
  const ps = idx.map((i) => pts[i]), ts = idx.map((i) => texs[i]);
  const out: Interval[] = [];
  let lo = -Infinity, loT: string | undefined;
  ps.forEach((p, i) => { out.push(iv(lo, p, false, false, loT, ts[i])); lo = p; loT = ts[i]; });
  out.push(iv(lo, Infinity, false, false, loT));
  return out;
};

function contSetProblem(rng: Rng, level: number): Problem {
  const L = tx('Conjunto donde $f$ es continua (intervalos):', 'Conjunt on $f$ és contínua (intervals):');
  if (level === 3) {
    // (x + p) / (k - sqrt(x^2 + m)),  k^2 - m = r^2
    const r = rng.int(1, 4), k = r + rng.int(1, 3), m = k * k - r * r, p = rng.int(-4, 4);
    const set = minus([-r, r], [String(-r), String(r)]);
    const f = (x: number) => (x + p) / (k - Math.sqrt(x * x + m));
    return {
      statement: tx(`Estudia la continuidad de $f(x) = \\dfrac{${xm(-p)}}{${k} - \\sqrt{x^2 + ${m}}}$.`, `Estudia la continuïtat de $f(x) = \\dfrac{${xm(-p)}}{${k} - \\sqrt{x^2 + ${m}}}$.`),
      fields: [{ kind: 'interval', label: L, want: set }],
      steps: [
        tx(`$x^2 + ${m} > 0$ siempre: la raíz está definida en $\\mathbb{R}$. Solo falla donde se anula el denominador.`, `$x^2 + ${m} > 0$ sempre: l’arrel està definida a $\\mathbb{R}$. Només falla on s’anul·la el denominador.`),
        tx(`$$\\sqrt{x^2 + ${m}} = ${k} \\iff x^2 + ${m} = ${k * k} \\iff x^2 = ${r * r} \\iff x = \\pm ${r}$$`, `$$\\sqrt{x^2 + ${m}} = ${k} \\iff x^2 + ${m} = ${k * k} \\iff x^2 = ${r * r} \\iff x = \\pm ${r}$$`),
        tx(`**Solución:** $f$ es continua en $${setTex(set)}$.${Math.abs(p) === r ? ` (En $x = ${-p}$ el numerador también se anula: discontinuidad **evitable**.)` : ''}`, `**Solució:** $f$ és contínua a $${setTex(set)}$.${Math.abs(p) === r ? ` (A $x = ${-p}$ el numerador també s’anul·la: discontinuïtat **evitable**.)` : ''}`),
        <><NumberLine set={set} /><Plot xr={[-r - 5, r + 5]} yr={[-10, 10]} fns={[{ f, label: 'y = f(x)' }]} vlines={[{ x: -r }, { x: r }]} /></>,
      ],
    };
  }
  const r1 = rng.int(-5, 5);
  let r2 = rng.int(-5, 5); while (r2 === r1) r2 = rng.int(-5, 5);
  const p = level === 2 && rng.bool(0.4) ? r1 : rng.int(-5, 5);
  const roots = level === 1 ? [r1] : [r1, r2];
  const den = level === 1 ? xm(r1) : polyTex([1, -(r1 + r2), r1 * r2]);
  const set = minus(roots, roots.map(String));
  const f = (x: number) => (x - p) / roots.reduce((s, r) => s * (x - r), 1);
  const removable = roots.includes(p);
  return {
    statement: tx(`Estudia la continuidad de $f(x) = \\dfrac{${xm(p)}}{${den}}$.`, `Estudia la continuïtat de $f(x) = \\dfrac{${xm(p)}}{${den}}$.`),
    fields: [{ kind: 'interval', label: L, want: set }],
    steps: [
      tx('Cociente de polinomios: es continua salvo donde se anula el denominador.', 'Quocient de polinomis: és contínua excepte on s’anul·la el denominador.'),
      level === 1
        ? tx(`$${den} = 0 \\iff x = ${r1}$.`, `$${den} = 0 \\iff x = ${r1}$.`)
        : tx(`$${den} = (${xm(r1)})(${xm(r2)}) = 0 \\iff x = ${r1}$ o $x = ${r2}$.`, `$${den} = (${xm(r1)})(${xm(r2)}) = 0 \\iff x = ${r1}$ o $x = ${r2}$.`),
      removable
        ? tx(`En $x = ${p}$ el numerador también se anula: el límite existe (se simplifica el factor), discontinuidad **evitable**. Pero $f$ no está definida ahí, así que no es continua en ese punto.`, `A $x = ${p}$ el numerador també s’anul·la: el límit existeix (se simplifica el factor), discontinuïtat **evitable**. Però $f$ no hi està definida, així que no és contínua en aquest punt.`)
        : tx('En esos puntos el numerador no se anula: son asíntotas verticales (salto infinito).', 'En aquests punts el numerador no s’anul·la: són asímptotes verticals (salt infinit).'),
      tx(`**Solución:** $f$ es continua en $${setTex(set)}$.`, `**Solució:** $f$ és contínua a $${setTex(set)}$.`),
      <><NumberLine set={set} /><Plot xr={[Math.min(...roots) - 5, Math.max(...roots) + 5]} yr={[-8, 8]} fns={[{ f, label: 'y = f(x)' }]} vlines={roots.map((x) => ({ x }))} /></>,
    ],
  };
}

export const contSetGen: Generator = {
  id: 'contSet', block: 2, ex: [5],
  title: tx('Estudio de la continuidad', 'Estudi de la continuïtat'),
  desc: tx('¿Dónde es continua? Cocientes y raíces.', 'On és contínua? Quocients i arrels.'),
  gen: (rng, level) => contSetProblem(rng, level),
};

/* ---------------- Parámetros para la continuidad ---------------- */

function param1(rng: Rng): Problem {
  const x0 = rng.intNZ(-3, 3), a = rng.intNZ(-5, 5), m = rng.intNZ(-4, 4), n = rng.int(-6, 6);
  const b1 = m * x0 + n - a * x0;
  const left = `ax ${b1 > 0 ? '+ ' + b1 : b1 < 0 ? '- ' + -b1 : ''}`, right = polyTex([m, n]);
  const V = m * x0 + n;
  return {
    statement: tx(`Halla $a$ para que $f(x) = \\begin{cases} ${left} & \\text{si } x < ${x0} \\\\ ${right} & \\text{si } x \\geq ${x0} \\end{cases}$ sea continua.`, `Troba $a$ perquè $f(x) = \\begin{cases} ${left} & \\text{si } x < ${x0} \\\\ ${right} & \\text{si } x \\geq ${x0} \\end{cases}$ sigui contínua.`),
    fields: [{ kind: 'number', prefixTex: 'a =', want: a, wantTex: String(a) }],
    steps: [
      tx(`Cada trozo es continuo; imponemos continuidad en $x = ${x0}$: $\\lim_{x\\to ${x0}^-} f = \\lim_{x\\to ${x0}^+} f = f(${x0})$.`, `Cada tros és continu; imposem continuïtat a $x = ${x0}$: $\\lim_{x\\to ${x0}^-} f = \\lim_{x\\to ${x0}^+} f = f(${x0})$.`),
      tx(`Izquierda: $${cf(x0)}a ${sn(b1)}$. Derecha: $f(${x0}) = ${V}$.`, `Esquerra: $${cf(x0)}a ${sn(b1)}$. Dreta: $f(${x0}) = ${V}$.`),
      tx(`$$${cf(x0)}a ${sn(b1)} = ${V} \\iff ${cf(x0)}a = ${V - b1} \\iff a = ${a}$$`, `$$${cf(x0)}a ${sn(b1)} = ${V} \\iff ${cf(x0)}a = ${V - b1} \\iff a = ${a}$$`),
      <Plot xr={[x0 - 5, x0 + 5]} yr={[V - 10, V + 10]} fns={[{ f: (x) => a * x + b1, domain: [-99, x0] }, { f: (x) => m * x + n, domain: [x0, 99] }]} points={[{ x: x0, y: V, color: 'var(--c3)' }]} />,
    ],
  };
}

function param2(rng: Rng): Problem {
  const kind = rng.pick(['quad', 'log', 'exp'] as const);
  if (kind === 'quad') {
    const x0 = rng.pick([-2, -1, 1, 2]), a = rng.intNZ(-4, 4), p = rng.int(-4, 4), m = rng.intNZ(-3, 3), n = rng.int(-6, 6);
    const V = m * x0 + n, q = V - a * x0 * x0 - p * x0;
    const left = `ax^2 ${polyTex([p, q]).replace(/^(?!-)/, '+ ').replace(/^-/, '- ').replace(/^\+ 0$/, '')}`;
    return {
      statement: tx(`Halla $a$ para que $f(x) = \\begin{cases} ${left} & \\text{si } x < ${x0} \\\\ ${polyTex([m, n])} & \\text{si } x \\geq ${x0} \\end{cases}$ sea continua en $x = ${x0}$.`, `Troba $a$ perquè $f(x) = \\begin{cases} ${left} & \\text{si } x < ${x0} \\\\ ${polyTex([m, n])} & \\text{si } x \\geq ${x0} \\end{cases}$ sigui contínua a $x = ${x0}$.`),
      fields: [{ kind: 'number', prefixTex: 'a =', want: a, wantTex: String(a) }],
      steps: [
        tx(`Límite por la izquierda (sustituimos $x = ${x0}$): $${cf(x0 * x0)}a ${sn(p * x0 + q)}$.`, `Límit per l’esquerra (substituïm $x = ${x0}$): $${cf(x0 * x0)}a ${sn(p * x0 + q)}$.`),
        tx(`Por la derecha y valor: $f(${x0}) = ${V}$.`, `Per la dreta i valor: $f(${x0}) = ${V}$.`),
        tx(`$$${cf(x0 * x0)}a ${sn(p * x0 + q)} = ${V} \\iff a = ${x0 * x0 === 1 ? '' : `\\frac{${V - p * x0 - q}}{${x0 * x0}} = `}${a}$$`, `$$${cf(x0 * x0)}a ${sn(p * x0 + q)} = ${V} \\iff a = ${x0 * x0 === 1 ? '' : `\\frac{${V - p * x0 - q}}{${x0 * x0}} = `}${a}$$`),
      ],
    };
  }
  if (kind === 'log') {
    const k = rng.int(1, 3), c = rng.int(-3, 3);
    const want = k - c;
    const eT = k === 1 ? 'e' : `e^{${k}}`;
    return {
      statement: tx(`Halla $a$ para que $f(x) = \\begin{cases} a ${c ? (c > 0 ? '+ ' + c : '- ' + -c) : ''} + x^2 & x \\leq 0 \\\\ \\ln(x + ${eT}) & x > 0 \\end{cases}$ sea continua.`, `Troba $a$ perquè $f(x) = \\begin{cases} a ${c ? (c > 0 ? '+ ' + c : '- ' + -c) : ''} + x^2 & x \\leq 0 \\\\ \\ln(x + ${eT}) & x > 0 \\end{cases}$ sigui contínua.`),
      fields: [{ kind: 'number', prefixTex: 'a =', want, wantTex: String(want) }],
      steps: [
        tx(`$f(0) = \\lim_{x\\to 0^-} f = a ${c ? (c > 0 ? '+ ' + c : '- ' + -c) : ''}$.`, `$f(0) = \\lim_{x\\to 0^-} f = a ${c ? (c > 0 ? '+ ' + c : '- ' + -c) : ''}$.`),
        tx(`$\\lim_{x\\to 0^+} \\ln(x + ${eT}) = \\ln ${eT} = ${k}$.`, `$\\lim_{x\\to 0^+} \\ln(x + ${eT}) = \\ln ${eT} = ${k}$.`),
        tx(`$$a ${c ? (c > 0 ? '+ ' + c : '- ' + -c) : ''} = ${k} \\iff a = ${want}$$`, `$$a ${c ? (c > 0 ? '+ ' + c : '- ' + -c) : ''} = ${k} \\iff a = ${want}$$`),
      ],
    };
  }
  const c = rng.int(-4, 4), m = rng.intNZ(-3, 3);
  return {
    statement: tx(`Halla $a$ para que $f(x) = \\begin{cases} a\\,e^{x} & x < 0 \\\\ ${polyTex([m, c])} & x \\geq 0 \\end{cases}$ sea continua.`, `Troba $a$ perquè $f(x) = \\begin{cases} a\\,e^{x} & x < 0 \\\\ ${polyTex([m, c])} & x \\geq 0 \\end{cases}$ sigui contínua.`),
    fields: [{ kind: 'number', prefixTex: 'a =', want: c, wantTex: String(c) }],
    steps: [
      tx(`$\\lim_{x\\to 0^-} a e^x = a\\cdot e^0 = a$.`, `$\\lim_{x\\to 0^-} a e^x = a\\cdot e^0 = a$.`),
      tx(`$f(0) = \\lim_{x\\to 0^+} (${polyTex([m, c])}) = ${c}$.`, `$f(0) = \\lim_{x\\to 0^+} (${polyTex([m, c])}) = ${c}$.`),
      tx(`Continua $\\iff a = ${c}$.`, `Contínua $\\iff a = ${c}$.`),
    ],
  };
}

function param3(rng: Rng): Problem {
  // m0 x + n0 (x <= x1);  a x + q (x1 < x <= x2);  -x + b (x > x2)
  const x1 = rng.pick([-2, -1, 1]), x2 = x1 + rng.int(2, 4);
  const a = rng.intNZ(-4, 4), q = rng.int(-5, 5), m0 = rng.intNZ(-3, 3);
  const n0 = a * x1 + q - m0 * x1;
  const V1 = m0 * x1 + n0, V2 = a * x2 + q, b = V2 + x2;
  const qT = q === 0 ? '' : q > 0 ? `+ ${q}` : `- ${-q}`;
  return {
    statement: tx(`Halla $a$ y $b$ para que sea continua $$f(x) = \\begin{cases} ${polyTex([m0, n0])} & \\text{si } x \\leq ${x1} \\\\ ax ${qT} & \\text{si } ${x1} < x \\leq ${x2} \\\\ -x + b & \\text{si } x > ${x2} \\end{cases}$$`, `Troba $a$ i $b$ perquè sigui contínua $$f(x) = \\begin{cases} ${polyTex([m0, n0])} & \\text{si } x \\leq ${x1} \\\\ ax ${qT} & \\text{si } ${x1} < x \\leq ${x2} \\\\ -x + b & \\text{si } x > ${x2} \\end{cases}$$`),
    fields: [
      { kind: 'number', prefixTex: 'a =', want: a, wantTex: String(a) },
      { kind: 'number', prefixTex: 'b =', want: b, wantTex: String(b) },
    ],
    steps: [
      tx(`**En $x = ${x1}$:** $f(${x1}) = ${V1}$ y por la derecha $${cf(x1)}a ${qT}$. $$${cf(x1)}a ${qT} = ${V1} \\iff a = ${a}$$`, `**A $x = ${x1}$:** $f(${x1}) = ${V1}$ i per la dreta $${cf(x1)}a ${qT}$. $$${cf(x1)}a ${qT} = ${V1} \\iff a = ${a}$$`),
      tx(`**En $x = ${x2}$:** $f(${x2}) = ${a}\\cdot ${x2} ${qT} = ${V2}$ y por la derecha $-${x2} + b$. $$b = ${V2} + ${x2} = ${b}$$`, `**A $x = ${x2}$:** $f(${x2}) = ${a}\\cdot ${x2} ${qT} = ${V2}$ i per la dreta $-${x2} + b$. $$b = ${V2} + ${x2} = ${b}$$`),
      <Plot xr={[x1 - 4, x2 + 4]} yr={[Math.min(V1, V2) - 8, Math.max(V1, V2) + 8]} fns={[{ f: (x) => m0 * x + n0, domain: [-99, x1] }, { f: (x) => a * x + q, domain: [x1, x2] }, { f: (x) => -x + b, domain: [x2, 99] }]} points={[{ x: x1, y: V1, color: 'var(--c3)' }, { x: x2, y: V2, color: 'var(--c3)' }]} />,
    ],
  };
}

export const contParamGen: Generator = {
  id: 'contParam', block: 2, ex: [6, 7, 8],
  title: tx('Parámetros para la continuidad', 'Paràmetres per a la continuïtat'),
  desc: tx('Funciones a trozos: igualar los límites laterales en los puntos de unión.', 'Funcions a trossos: igualar els límits laterals als punts d’unió.'),
  gen: (rng, level) => (level === 1 ? param1(rng) : level === 2 ? param2(rng) : param3(rng)),
};

