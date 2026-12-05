import { tx } from '../../i18n/lang';
import type { Generator, Problem } from './types';
import { F, ftex, mul, sub, val, type Frac } from '../../core/frac';
import { lineTex, polyTex } from '../../core/format';
import { Plot } from '../../core/Plot';
import type { Rng } from '../../core/random';
import { xm } from './util';

const LINE = tx('Ecuación de la recta tangente:', 'Equació de la recta tangent:');
const SLOPE = tx('Pendiente de la tangente:', 'Pendent de la tangent:');

function finish(f: (x: number) => number, fTex: string, x0: number, y0: Frac, m: Frac, derivStep: ReturnType<typeof tx>): Problem {
  const n = sub(y0, mul(m, F(x0)));
  const M = val(m), N = val(n);
  return {
    statement: tx(`Halla la recta tangente a $f(x) = ${fTex}$ en el punto de abscisa $x = ${x0}$.`, `Troba la recta tangent a $f(x) = ${fTex}$ en el punt d’abscissa $x = ${x0}$.`),
    fields: [
      { kind: 'number', label: SLOPE, prefixTex: `f'(${x0}) =`, want: M, wantTex: ftex(m) },
      { kind: 'expr', label: LINE, prefixTex: 'y =', want: (x) => M * x + N, domain: [{ a: -5, b: 5 }], wantTex: lineTex(m, n) },
    ],
    steps: [
      tx(`Recta tangente: $y = f(${x0}) + f'(${x0})\\,(x - ${x0})$. Punto: $f(${x0}) = ${ftex(y0)}$.`, `Recta tangent: $y = f(${x0}) + f'(${x0})\\,(x - ${x0})$. Punt: $f(${x0}) = ${ftex(y0)}$.`),
      derivStep,
      tx(`$$y = ${ftex(y0)} ${m.n >= 0 ? '+' : '-'} ${ftex(F(Math.abs(m.n), m.d))}\\,(${xm(x0)}) \\iff ${lineTex(m, n)}$$`, `$$y = ${ftex(y0)} ${m.n >= 0 ? '+' : '-'} ${ftex(F(Math.abs(m.n), m.d))}\\,(${xm(x0)}) \\iff ${lineTex(m, n)}$$`),
      <Plot xr={[x0 - 5, x0 + 5]} yr={[val(y0) - 8, val(y0) + 8]} fns={[{ f, label: 'y = f(x)' }, { f: (x) => M * x + N, label: 'tangent' }]} points={[{ x: x0, y: val(y0), color: 'var(--c3)' }]} />,
    ],
  };
}

function polyTan(rng: Rng, deg: number): Problem {
  const cs = deg === 2 ? [rng.intNZ(-3, 3), rng.int(-5, 5), rng.int(-5, 5)] : [rng.pick([-1, 1]), rng.int(-3, 3), rng.int(-4, 4), rng.int(-4, 4)];
  const x0 = rng.int(-3, 3);
  const d = cs.slice(0, -1).map((c, i) => c * (cs.length - 1 - i));
  const f = (x: number) => cs.reduce((s, c) => s * x + c, 0);
  const fp = (x: number) => d.reduce((s, c) => s * x + c, 0);
  const m = F(fp(x0)), y0 = F(f(x0));
  return finish(f, polyTex(cs), x0, y0, m, tx(`Derivada: $f'(x) = ${polyTex(d)}$, así que $f'(${x0}) = ${ftex(m)}$.`, `Derivada: $f'(x) = ${polyTex(d)}$, així que $f'(${x0}) = ${ftex(m)}$.`));
}

function ratTan(rng: Rng): Problem {
  const a = rng.intNZ(-3, 3), b = rng.int(-5, 5), p = rng.int(-3, 3);
  if (a * p - b === 0) return ratTan(rng);
  let x0 = rng.int(-3, 3); while (x0 + p === 0) x0 = rng.int(-3, 3);
  const f = (x: number) => (a * x + b) / (x + p);
  const y0 = F(a * x0 + b, x0 + p), m = F(a * p - b, (x0 + p) ** 2);
  const num = polyTex([a, b]), den = polyTex([1, p]);
  return finish(f, `\\dfrac{${num}}{${den}}`, x0, y0, m, tx(
    `Regla del cociente: $$f'(x) = \\frac{${a}(${den}) - (${num})\\cdot 1}{(${den})^2} = \\frac{${a * p - b}}{(${den})^2} \\Rightarrow f'(${x0}) = \\frac{${a * p - b}}{${(x0 + p) ** 2}} = ${ftex(m)}$$`,
    `Regla del quocient: $$f'(x) = \\frac{${a}(${den}) - (${num})\\cdot 1}{(${den})^2} = \\frac{${a * p - b}}{(${den})^2} \\Rightarrow f'(${x0}) = \\frac{${a * p - b}}{${(x0 + p) ** 2}} = ${ftex(m)}$$`,
  ));
}

function exterior(rng: Rng): Problem {
  const p = rng.intNZ(-3, 3), q = rng.int(-4, 4), r = rng.int(-5, 5);
  const a1 = rng.int(-4, 3);
  const a2 = a1 + 2 * rng.int(1, 3);
  const x0 = (a1 + a2) / 2;
  const y0 = p * a1 * a2 + q * x0 + r;
  const f = (x: number) => p * x * x + q * x + r;
  const fp = (x: number) => 2 * p * x + q;
  const fT = polyTex([p, q, r]);
  const A = p, B = -2 * p * x0, C = y0 - q * x0 - r;
  const tl = (a: number) => (x: number) => f(a) + fp(a) * (x - a);
  return {
    statement: tx(`Halla los puntos de la curva $f(x) = ${fT}$ cuya recta tangente pasa por el punto exterior $(${x0}, ${y0})$.`, `Troba els punts de la corba $f(x) = ${fT}$ la recta tangent dels quals passa pel punt exterior $(${x0}, ${y0})$.`),
    fields: [
      { kind: 'point', label: tx('Punto con la abscisa **menor**:', 'Punt amb l’abscissa **més petita**:'), want: [a1, f(a1)], wantTex: `(${a1}, ${f(a1)})` },
      { kind: 'point', label: tx('Punto con la abscisa **mayor**:', 'Punt amb l’abscissa **més gran**:'), want: [a2, f(a2)], wantTex: `(${a2}, ${f(a2)})` },
    ],
    steps: [
      tx(`$f'(x) = ${polyTex([2 * p, q])}$. Tangente en $x = a$: $y = f(a) + f'(a)(x - a)$.`, `$f'(x) = ${polyTex([2 * p, q])}$. Tangent a $x = a$: $y = f(a) + f'(a)(x - a)$.`),
      tx(`Imponemos que pase por $(${x0}, ${y0})$: $$${y0} = ${polyTex([p, q, r], 'a')} + (${polyTex([2 * p, q], 'a')})(${x0} - a)$$`, `Imposem que passi per $(${x0}, ${y0})$: $$${y0} = ${polyTex([p, q, r], 'a')} + (${polyTex([2 * p, q], 'a')})(${x0} - a)$$`),
      tx(`Simplificando: $$${polyTex([A, B, C], 'a')} = 0 \\iff a = ${a1},\\ a = ${a2}$$`, `Simplificant: $$${polyTex([A, B, C], 'a')} = 0 \\iff a = ${a1},\\ a = ${a2}$$`),
      tx(`**Puntos:** $(${a1}, ${f(a1)})$ y $(${a2}, ${f(a2)})$.`, `**Punts:** $(${a1}, ${f(a1)})$ i $(${a2}, ${f(a2)})$.`),
      <Plot xr={[a1 - 3, a2 + 3]} yr={[Math.min(f(a1), f(a2), y0) - 6, Math.max(f(a1), f(a2), y0) + 6]} fns={[{ f, label: 'y = f(x)' }, { f: tl(a1) }, { f: tl(a2) }]} points={[{ x: x0, y: y0, color: 'var(--c4)' }, { x: a1, y: f(a1), color: 'var(--c3)' }, { x: a2, y: f(a2), color: 'var(--c3)' }]} />,
    ],
  };
}

export const tangentGen: Generator = {
  id: 'tangent', block: 4, ex: [11, 12],
  title: tx('Recta tangente', 'Recta tangent'),
  desc: tx('Pendiente con la derivada, ecuación de la tangente y tangentes desde un punto exterior.', 'Pendent amb la derivada, equació de la tangent i tangents des d’un punt exterior.'),
  gen: (rng, level) => (level === 1 ? polyTan(rng, rng.pick([2, 3])) : level === 2 ? ratTan(rng) : exterior(rng)),
};

