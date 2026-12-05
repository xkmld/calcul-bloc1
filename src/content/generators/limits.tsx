import { tx } from '../../i18n/lang';
import type { Generator, Problem } from './types';
import type { Field } from '../../core/AnswerBox';
import { F, ftex, val } from '../../core/frac';
import { polyTex } from '../../core/format';
import { Plot } from '../../core/Plot';
import type { Rng } from '../../core/random';
import { limValTex, xm } from './util';

const LBL = tx('Valor del límite (número, inf, -inf o ∄ si no existe):', 'Valor del límit (nombre, inf, -inf o ∄ si no existeix):');
const fld = (want: number | null, tex?: string): Field[] => [{ kind: 'limit', label: LBL, want, wantTex: limValTex(want, tex) }];
const st = (limTex: string) => tx(`Calcula $${limTex}$.`, `Calcula $${limTex}$.`);
const sq = (p: number) => (p === 0 ? '\\sqrt{x}' : `\\sqrt{x ${p > 0 ? '+' : '-'} ${Math.abs(p)}}`);
const mul = (ps: number[][]) => ps.reduce((acc, f) => { const out = new Array(acc.length + f.length - 1).fill(0); acc.forEach((a, i) => f.forEach((b, j) => { out[i + j] += a * b; })); return out; }, [1]);
const ev = (cs: number[], x: number) => cs.reduce((s, c) => s * x + c, 0);

/* ---------------- 0/0 ---------------- */

function simple00(rng: Rng): Problem {
  const r = rng.intNZ(-6, 6);
  let s = rng.int(-6, 6); while (s === r) s = rng.int(-6, 6);
  const num = mul([[1, -r], [1, -s]]);
  const ans = r - s;
  const L = `\\lim_{x \\to ${r}} \\dfrac{${polyTex(num)}}{${xm(r)}}`;
  return {
    statement: st(L), fields: fld(ans, String(ans)),
    steps: [
      tx(`Sustituyendo $x = ${r}$: numerador $${ev(num, r)}$, denominador $0$. Indeterminación $\\frac00$: el numerador tiene el factor $(${xm(r)})$.`, `Substituint $x = ${r}$: numerador $${ev(num, r)}$, denominador $0$. Indeterminació $\\frac00$: el numerador té el factor $(${xm(r)})$.`),
      tx(`Factorizamos: $${polyTex(num)} = (${xm(r)})(${xm(s)})$.`, `Factoritzem: $${polyTex(num)} = (${xm(r)})(${xm(s)})$.`),
      tx(`$$\\lim_{x \\to ${r}} \\frac{(${xm(r)})(${xm(s)})}{${xm(r)}} = \\lim_{x \\to ${r}} (${xm(s)}) = ${ans}$$`, `$$\\lim_{x \\to ${r}} \\frac{(${xm(r)})(${xm(s)})}{${xm(r)}} = \\lim_{x \\to ${r}} (${xm(s)}) = ${ans}$$`),
      <Plot xr={[r - 5, r + 5]} yr={[ans - 6, ans + 6]} fns={[{ f: (x) => ev(num, x) / (x - r), label: 'y = f(x)' }]} points={[{ x: r, y: ans, open: true }]} />,
    ],
  };
}

function quot00(rng: Rng): Problem {
  const r = rng.int(-4, 4);
  const pick = () => { let v = rng.int(-5, 5); while (v === r) v = rng.int(-5, 5); return v; };
  const s = pick(); let t = pick(); while (t === s) t = pick();
  const k = rng.pick([1, 1, 2, 3]);
  const num = mul([[k, -k * r], [1, -s]]), den = mul([[1, -r], [1, -t]]);
  const ans = F(k * (r - s), r - t);
  const L = `\\lim_{x \\to ${r}} \\dfrac{${polyTex(num)}}{${polyTex(den)}}`;
  return {
    statement: st(L), fields: fld(val(ans), ftex(ans)),
    steps: [
      tx(`En $x = ${r}$ se anulan numerador y denominador: $\\frac00$. Los dos tienen el factor $(${xm(r)})$.`, `A $x = ${r}$ s’anul·len numerador i denominador: $\\frac00$. Tots dos tenen el factor $(${xm(r)})$.`),
      tx(`$$${polyTex(num)} = ${k === 1 ? '' : k}(${xm(r)})(${xm(s)}), \\qquad ${polyTex(den)} = (${xm(r)})(${xm(t)})$$`, `$$${polyTex(num)} = ${k === 1 ? '' : k}(${xm(r)})(${xm(s)}), \\qquad ${polyTex(den)} = (${xm(r)})(${xm(t)})$$`),
      tx(`$$\\lim_{x \\to ${r}} \\frac{${k === 1 ? '' : k}(${xm(s)})}{${xm(t)}} = \\frac{${k * (r - s)}}{${r - t}} = ${ftex(ans)}$$`, `$$\\lim_{x \\to ${r}} \\frac{${k === 1 ? '' : k}(${xm(s)})}{${xm(t)}} = \\frac{${k * (r - s)}}{${r - t}} = ${ftex(ans)}$$`),
    ],
  };
}

function conj00(rng: Rng): Problem {
  const q = rng.int(1, 4), r = rng.int(-3, 6), p = q * q - r;
  const inv = rng.bool();
  const ans = inv ? F(2 * q) : F(1, 2 * q);
  const top = `${sq(p)} - ${q}`;
  const L = inv ? `\\lim_{x \\to ${r}} \\dfrac{${xm(r)}}{${top}}` : `\\lim_{x \\to ${r}} \\dfrac{${top}}{${xm(r)}}`;
  return {
    statement: st(L), fields: fld(val(ans), ftex(ans)),
    steps: [
      tx(`En $x = ${r}$: $\\sqrt{${r + p}} - ${q} = 0$ y $${xm(r)} = 0$. Indeterminación $\\frac00$ con raíces: multiplicamos por el **conjugado** $${sq(p)} + ${q}$.`, `A $x = ${r}$: $\\sqrt{${r + p}} - ${q} = 0$ i $${xm(r)} = 0$. Indeterminació $\\frac00$ amb arrels: multipliquem pel **conjugat** $${sq(p)} + ${q}$.`),
      tx(`$$(${top})(${sq(p)} + ${q}) = (${polyTex([1, p])}) - ${q * q} = ${xm(r)}$$`, `$$(${top})(${sq(p)} + ${q}) = (${polyTex([1, p])}) - ${q * q} = ${xm(r)}$$`),
      inv
        ? tx(`$$\\lim_{x \\to ${r}} \\frac{(${xm(r)})(${sq(p)} + ${q})}{${xm(r)}} = \\lim_{x \\to ${r}} (${sq(p)} + ${q}) = ${q} + ${q} = ${2 * q}$$`, `$$\\lim_{x \\to ${r}} \\frac{(${xm(r)})(${sq(p)} + ${q})}{${xm(r)}} = \\lim_{x \\to ${r}} (${sq(p)} + ${q}) = ${q} + ${q} = ${2 * q}$$`)
        : tx(`$$\\lim_{x \\to ${r}} \\frac{${xm(r)}}{(${xm(r)})(${sq(p)} + ${q})} = \\lim_{x \\to ${r}} \\frac{1}{${sq(p)} + ${q}} = \\frac{1}{${2 * q}}$$`, `$$\\lim_{x \\to ${r}} \\frac{${xm(r)}}{(${xm(r)})(${sq(p)} + ${q})} = \\lim_{x \\to ${r}} \\frac{1}{${sq(p)} + ${q}} = \\frac{1}{${2 * q}}$$`),
    ],
  };
}

export const lim00Gen: Generator = {
  id: 'lim00', block: 3, ex: [9, 10],
  title: tx('Indeterminación 0/0', 'Indeterminació 0/0'),
  desc: tx('Factorizar y simplificar, o multiplicar por el conjugado.', 'Factoritzar i simplificar, o multiplicar pel conjugat.'),
  gen: (rng, level) => (level === 1 ? simple00(rng) : level === 2 ? quot00(rng) : conj00(rng)),
};

/* ---------------- en el infinito ---------------- */

function ratInf(rng: Rng, toMinus: boolean): Problem {
  const dp = rng.int(1, 3), dq = rng.int(1, 3);
  const P = [rng.intNZ(-5, 5), ...Array.from({ length: dp }, () => rng.int(-7, 7))];
  const Q = [rng.intNZ(-5, 5), ...Array.from({ length: dq }, () => rng.int(-7, 7))];
  const lp = P[0], lq = Q[0];
  const sgnX = toMinus && (dp - dq) % 2 !== 0 ? -1 : 1;
  const want = dp > dq ? (Math.sign(lp / lq) * sgnX > 0 ? Infinity : -Infinity) : dp === dq ? val(F(lp, lq)) : 0;
  const wT = dp === dq ? ftex(F(lp, lq)) : undefined;
  const a = toMinus ? '-\\infty' : '+\\infty';
  const domP = polyTex([lp, ...Array(dp).fill(0)]), domQ = polyTex([lq, ...Array(dq).fill(0)]);
  return {
    statement: st(`\\lim_{x \\to ${a}} \\dfrac{${polyTex(P)}}{${polyTex(Q)}}`), fields: fld(want, wT),
    steps: [
      tx(`Indeterminación $\\frac{\\infty}{\\infty}$. En el infinito un polinomio se comporta como su **término de mayor grado**: $$\\lim_{x \\to ${a}} \\frac{${domP}}{${domQ}}$$`, `Indeterminació $\\frac{\\infty}{\\infty}$. A l’infinit un polinomi es comporta com el seu **terme de grau més alt**: $$\\lim_{x \\to ${a}} \\frac{${domP}}{${domQ}}$$`),
      dp > dq
        ? tx(`Grado arriba ($${dp}$) mayor que abajo ($${dq}$): queda $${ftex(F(lp, lq))}\\,x^{${dp - dq}}$ con $x \\to ${a}$, que tiende a $${limValTex(want)}$.`, `Grau a dalt ($${dp}$) més gran que a baix ($${dq}$): queda $${ftex(F(lp, lq))}\\,x^{${dp - dq}}$ amb $x \\to ${a}$, que tendeix a $${limValTex(want)}$.`)
        : dp === dq
          ? tx(`Mismo grado: el límite es el cociente de coeficientes principales, $\\frac{${lp}}{${lq}} = ${wT}$.`, `Mateix grau: el límit és el quocient de coeficients principals, $\\frac{${lp}}{${lq}} = ${wT}$.`)
          : tx(`Grado abajo mayor: queda $\\frac{${lp}}{${lq}\\,x^{${dq - dp}}} \\to 0$.`, `Grau a baix més gran: queda $\\frac{${lp}}{${lq}\\,x^{${dq - dp}}} \\to 0$.`),
    ],
  };
}

function sqrtInf(rng: Rng): Problem {
  const p = rng.intNZ(-8, 8), q = rng.int(-5, 5);
  const minus = rng.bool();
  const inner = polyTex([1, p, q]);
  if (!minus) {
    const ans = F(p, 2);
    return {
      statement: st(`\\lim_{x \\to +\\infty} \\left(\\sqrt{${inner}} - x\\right)`), fields: fld(val(ans), ftex(ans)),
      steps: [
        tx('Indeterminación $\\infty - \\infty$: multiplicamos y dividimos por el conjugado.', 'Indeterminació $\\infty - \\infty$: multipliquem i dividim pel conjugat.'),
        tx(`$$\\frac{(${inner}) - x^2}{\\sqrt{${inner}} + x} = \\frac{${polyTex([p, q])}}{\\sqrt{${inner}} + x}$$`, `$$\\frac{(${inner}) - x^2}{\\sqrt{${inner}} + x} = \\frac{${polyTex([p, q])}}{\\sqrt{${inner}} + x}$$`),
        tx(`Dividimos entre $x$ (y $\\sqrt{${inner}}/x \\to 1$): $$\\lim = \\frac{${p}}{1 + 1} = ${ftex(ans)}$$`, `Dividim entre $x$ (i $\\sqrt{${inner}}/x \\to 1$): $$\\lim = \\frac{${p}}{1 + 1} = ${ftex(ans)}$$`),
      ],
    };
  }
  const ans = F(-p, 2);
  const innerT = polyTex([1, -p, q]);
  return {
    statement: st(`\\lim_{x \\to -\\infty} \\left(\\sqrt{${inner}} + x\\right)`), fields: fld(val(ans), ftex(ans)),
    steps: [
      tx(`Con $x \\to -\\infty$: $\\infty - \\infty$. Cambio $x = -t$, $t \\to +\\infty$: $$\\lim_{t \\to +\\infty} \\left(\\sqrt{${innerT.replace(/x/g, 't')}} - t\\right)$$`, `Amb $x \\to -\\infty$: $\\infty - \\infty$. Canvi $x = -t$, $t \\to +\\infty$: $$\\lim_{t \\to +\\infty} \\left(\\sqrt{${innerT.replace(/x/g, 't')}} - t\\right)$$`),
      tx(`Conjugado: $$\\frac{${polyTex([-p, q], 't')}}{\\sqrt{${innerT.replace(/x/g, 't')}} + t} \\longrightarrow \\frac{${-p}}{2} = ${ftex(ans)}$$`, `Conjugat: $$\\frac{${polyTex([-p, q], 't')}}{\\sqrt{${innerT.replace(/x/g, 't')}} + t} \\longrightarrow \\frac{${-p}}{2} = ${ftex(ans)}$$`),
    ],
  };
}

function oneInf(rng: Rng): Problem {
  const kind = rng.pick(['a', 'b', 'c'] as const);
  let L: string, E: number, steps: ReturnType<typeof tx>[];
  if (kind === 'a') {
    const k = rng.intNZ(-4, 4), m = rng.intNZ(-3, 3);
    E = k * m;
    L = `\\lim_{x \\to +\\infty} \\left(1 ${k > 0 ? '+' : '-'} \\frac{${Math.abs(k)}}{x}\\right)^{${m === 1 ? '' : m === -1 ? '-' : m}x}`;
    steps = [
      tx('Base $\\to 1$ y exponente $\\to \\infty$: indeterminación $1^\\infty$. Usamos $\\lim f^{\\,g} = e^{\\lim g\\,(f - 1)}$.', 'Base $\\to 1$ i exponent $\\to \\infty$: indeterminació $1^\\infty$. Fem servir $\\lim f^{\\,g} = e^{\\lim g\\,(f - 1)}$.'),
      tx(`$$\\lim_{x\\to+\\infty} ${m}x \\cdot \\frac{${k}}{x} = ${E}$$`, `$$\\lim_{x\\to+\\infty} ${m}x \\cdot \\frac{${k}}{x} = ${E}$$`),
    ];
  } else if (kind === 'b') {
    const p = rng.int(-5, 5); let q = rng.int(-5, 5); while (q === p) q = rng.int(-5, 5);
    const m = rng.intNZ(-2, 2);
    E = m * (p - q);
    L = `\\lim_{x \\to +\\infty} \\left(\\frac{${xm(-p)}}{${xm(-q)}}\\right)^{${m === 1 ? '' : m === -1 ? '-' : m}x}`;
    steps = [
      tx('Base $\\to 1$, exponente $\\to \\infty$: $1^\\infty$. $\\ \\lim f^{\\,g} = e^{\\lim g\\,(f - 1)}$.', 'Base $\\to 1$, exponent $\\to \\infty$: $1^\\infty$. $\\ \\lim f^{\\,g} = e^{\\lim g\\,(f - 1)}$.'),
      tx(`$f - 1 = \\frac{${xm(-p)} - (${xm(-q)})}{${xm(-q)}} = \\frac{${p - q}}{${xm(-q)}}$, así que $$\\lim_{x\\to+\\infty} \\frac{${m}x\\cdot(${p - q})}{${xm(-q)}} = ${E}$$`, `$f - 1 = \\frac{${xm(-p)} - (${xm(-q)})}{${xm(-q)}} = \\frac{${p - q}}{${xm(-q)}}$, així que $$\\lim_{x\\to+\\infty} \\frac{${m}x\\cdot(${p - q})}{${xm(-q)}} = ${E}$$`),
    ];
  } else {
    const c = rng.int(2, 4), n = rng.int(2, 4), k = rng.intNZ(-2, 2);
    E = k * c * n;
    L = `\\lim_{x \\to 1} \\left(${c}x^{${n}} - ${c - 1}\\right)^{\\frac{${k}}{x - 1}}`;
    steps = [
      tx(`Base $\\to ${c} - ${c - 1} = 1$, exponente $\\to \\pm\\infty$: $1^\\infty$. $\\ \\lim f^{\\,g} = e^{\\lim g\\,(f - 1)}$.`, `Base $\\to ${c} - ${c - 1} = 1$, exponent $\\to \\pm\\infty$: $1^\\infty$. $\\ \\lim f^{\\,g} = e^{\\lim g\\,(f - 1)}$.`),
      tx(`$$\\lim_{x\\to 1} \\frac{${k}\\,(${c}x^{${n}} - ${c})}{x - 1} = ${k * c}\\lim_{x\\to 1} \\frac{x^{${n}} - 1}{x - 1} = ${k * c}\\cdot ${n} = ${E}$$ (porque $x^{${n}} - 1 = (x - 1)(x^{${n - 1}} + \\dots + 1)$, con ${n} sumandos).`, `$$\\lim_{x\\to 1} \\frac{${k}\\,(${c}x^{${n}} - ${c})}{x - 1} = ${k * c}\\lim_{x\\to 1} \\frac{x^{${n}} - 1}{x - 1} = ${k * c}\\cdot ${n} = ${E}$$ (perquè $x^{${n}} - 1 = (x - 1)(x^{${n - 1}} + \\dots + 1)$, amb ${n} sumands).`),
    ];
  }
  const wT = E === 0 ? '1' : E === 1 ? 'e' : `e^{${E}}`;
  steps.push(tx(`$$${L} = ${wT}$$`, `$$${L} = ${wT}$$`));
  return { statement: st(L), fields: fld(Math.exp(E), wT), steps };
}

export const limInfGen: Generator = {
  id: 'limInf', block: 3, ex: [9],
  title: tx('Límites en el infinito', 'Límits a l’infinit'),
  desc: tx('Cocientes de polinomios, $\\infty - \\infty$ con raíces y $1^\\infty$.', 'Quocients de polinomis, $\\infty - \\infty$ amb arrels i $1^\\infty$.'),
  gen: (rng, level) => (level === 1 ? ratInf(rng, false) : level === 2 ? (rng.bool(0.4) ? ratInf(rng, true) : sqrtInf(rng)) : oneInf(rng)),
};
