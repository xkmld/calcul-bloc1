import { describe, it, expect } from 'vitest';
import { EXERCISES } from '../content/exercises';
import { GENERATORS } from '../content/generators';
import { checkField, type Field } from '../core/AnswerBox';
import { makeRng } from '../core/random';
import { setStr } from '../core/parse/intervals';
import { parseLimit } from '../core/parse/limit';

/** Respuestas tal como las escribiría un alumno, por ejercicio/apartado/campo */
const STUDENT: Record<string, string[]> = {
  '1': ['-2', '1'], '2': ['-1', 'pi'], '3': ['-3', '1', '-1', '1'],
  '4a': ['-inf', '+inf', '∄'], '4b': ['-3', '0', 'no existe'], '4c': ['inf', '∞', '+inf'], '4d': ['0', 'inf', 'no existeix'],
  '5a': ['(-inf,-2) U (-2,2) U (2,inf)', 'inf', '-inf'], '5b': ['[0,8]'], '5c': ['(-inf,0) U (0,inf)', '-inf', '+∞'], '5d': ['R'],
  '6': ['7'], '7': ['a = 1'], '8': ['21/10', '46/5', '4.2'],
  '9a': ['6'], '9b': ['-1'], '9c': ['2x'], '9d': ['1/4'], '9e': ['1/(2sqrt(x))'], '9f': ['1/2', '0', '∄'],
  '9g': ['inf'], '9h': ['e^(-30)'], '9i': ['+inf'], '9j': ['0'], '9k': ['-5/3'], '9l': ['3/2'], '9m': ['0'], '9n': ['∞'],
  '9o': ['-inf', '0', 'inf'], '9p': ['2'],
  '10': ['-inf', '1', '+inf'],
  '11': ['-3/25', 'y = -3x/25 + 16/25'],
  '12': ['(1, 2)', '(3,22)'],
};

const ex = (n: number) => EXERCISES.find((e) => e.n === n)!;
const field = (n: number, id: string, i: number) => ex(n).parts.find((p) => p.id === id)!.fields![i];

describe('ejercicios oficiales', () => {
  for (const e of EXERCISES) {
    for (const p of e.parts) {
      if (!p.fields) continue;
      const key = `${e.n}${p.id}`;
      it(`ej ${key}`, () => {
        const ans = STUDENT[key];
        expect(ans, 'falta respuesta de prueba ' + key).toBeDefined();
        expect(ans.length).toBe(p.fields!.length);
        p.fields!.forEach((f, i) => {
          const r = checkField(f, ans[i]);
          expect(r.ok, `${key} campo ${i}: "${ans[i]}"`).toBe(true);
        });
      });
    }
  }
  it('rechaza respuestas erróneas típicas', () => {
    expect(checkField(field(4, 'a', 0), '+inf').ok).toBe(false);
    expect(checkField(field(4, 'a', 2), 'inf').ok).toBe(false);
    expect(checkField(field(4, 'c', 2), '∄').ok).toBe(false);
    expect(checkField(field(9, 'h', 0), '0').ok).toBe(false);          // e^-30 no es 0
    expect(checkField(field(9, 'h', 0), '1').ok).toBe(false);
    expect(checkField(field(9, 'g', 0), '2').ok).toBe(false);
    expect(checkField(field(9, 'l', 0), '-3/2').ok).toBe(false);
    expect(checkField(field(5, 'a', 0), 'R').ok).toBe(false);
    expect(checkField(field(5, 'b', 0), '(0,8)').ok).toBe(false);
    expect(checkField(field(9, 'e', 0), '1/sqrt(x)').ok).toBe(false);
  });
  it('parser de límites', () => {
    expect(parseLimit('inf')).toBe(Infinity);
    expect(parseLimit('+∞')).toBe(Infinity);
    expect(parseLimit('-∞')).toBe(-Infinity);
    expect(parseLimit('L = -inf')).toBe(-Infinity);
    expect(parseLimit('no existe')).toBe('dne');
    expect(parseLimit('∄')).toBe('dne');
    expect(parseLimit('e^-30')).toBeCloseTo(Math.exp(-30), 25);
    expect(parseLimit('3/2')).toBe(1.5);
    expect(parseLimit('((')).toBe(null);
  });
});

/** Comprobación numérica independiente de las soluciones oficiales */
describe('verificación numérica de las soluciones', () => {
  const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b), `${a} vs ${b}`).toBeLessThan(tol * Math.max(1, Math.abs(b)));
  it('Bolzano (1, 2, 3)', () => {
    const g1 = (x: number) => x ** 3 - x ** 2 + x + 1;
    expect(g1(-1) * g1(0)).toBeLessThan(0);
    const g2 = (x: number) => Math.sin(x) + 2 * x - 1;
    expect(g2(0)).toBe(-1); close(g2(Math.PI / 2), Math.PI, 1e-12);
    const g3 = (x: number) => x ** 3 - 3 * x - 1;
    expect([g3(-2), g3(-1), g3(0), g3(2)]).toEqual([-3, 1, -1, 1]);
    for (const k of [1, 7, 13]) close(g3(2 * Math.cos((k * Math.PI) / 9)), 0, 1e-9);
    // la otra lectura x^3 = 3(x+1) solo tiene una raíz real: máximo local negativo
    const h = (x: number) => x ** 3 - 3 * x - 3;
    expect(h(-1)).toBeLessThan(0);
  });
  it('límites laterales (4)', () => {
    const e = 1e-6;
    const fa = (x: number) => (5 * x + 2) / (x * x - 1);
    expect(fa(1 - e)).toBeLessThan(-1e5); expect(fa(1 + e)).toBeGreaterThan(1e5);
    const fb = (x: number) => -3 / (1 + Math.exp(1 / (x - 1)));
    close(fb(1 - 1e-3), -3); close(fb(1 + 1e-3), 0);
    const fd = (x: number) => 3 ** (1 / x);
    close(fd(-1e-3), 0); expect(fd(1e-2)).toBeGreaterThan(1e40);
  });
  it('continuidad (5 a 8)', () => {
    const d = (x: number) => 3 - Math.sqrt(x * x + 5);
    close(d(2), 0, 1e-12); close(d(-2), 0, 1e-12);
    expect((2 + 1) / d(2 - 1e-6)).toBeGreaterThan(1e4); expect((2 + 1) / d(2 + 1e-6)).toBeLessThan(-1e4);
    expect(4 - (7 - 3) ** 2).toBe(7 * 7 - 61);
    const fc = (x: number) => x + Math.abs(x - 2) / x;
    expect(fc(-1e-6)).toBeLessThan(-1e5); expect(fc(1e-6)).toBeGreaterThan(1e5);
    const a6 = 7; expect(a6 * 1 + 3 - 5).toBe(-2 * 1 + 7);
    close(1 + 0, Math.log(0 + Math.E), 1e-12);
    const a = 21 / 10, b = 46 / 5, c = 21 / 5;
    close(-0.5 * -1 + 0.4, a * -1 + 3, 1e-12); close(a * 2 + 3, -2 + b, 1e-12); close(-5 + b, c, 1e-12);
  });
  it('límites (9)', () => {
    const h = 1e-7;
    close(((3 + h) ** 2 - 9) / h, 6);
    const fb = (x: number) => (2 * x ** 3 - 14 * x ** 2 + 12 * x) / (x ** 3 - 10 * x ** 2 + 27 * x - 18);
    close(fb(1 + 1e-6), -1); close(fb(1 - 1e-6), -1);
    close((Math.sqrt(4 + 1e-6) - 2) / 1e-6, 0.25);
    for (const x of [0.5, 2, 7]) close((Math.sqrt(x + 1e-8) - Math.sqrt(x)) / 1e-8, 1 / (2 * Math.sqrt(x)), 1e-3);
    close(1 / (2 + Math.exp(1 / -1e-3)), 0.5); close(1 / (2 + Math.exp(1 / 1e-2)), 0);
    expect(1 - 3 + 4).toBe(2); // 9g: base -> 2, no es 1^inf
    const lh = (x: number) => Math.exp((-2 / (x - 1)) * Math.log(3 * x ** 5 - 2));
    close(lh(1 + 1e-7) / Math.exp(-30), 1, 1e-3); close(lh(1 - 1e-7) / Math.exp(-30), 1, 1e-3);
    close((-5 * 1e8 ** 2 - 7e8 - 3) / (3 * 1e8 ** 2 + 5e8 - 6), -5 / 3);
    const x = -1e5; close(-3 * x / (Math.sqrt(x * x - 3 * x) - x), 1.5);
    close(Math.sqrt(x * x - 3 * x) + x, 1.5, 1e-3);
    const o = (x: number, a: number, b: number) => x * x - Math.sqrt(x ** 3 + a) * Math.sqrt(x + b);
    expect(o(1e4, 3, 1)).toBeLessThan(-1000); expect(o(1e4, 3, -1)).toBeGreaterThan(1000); expect(Math.abs(o(1e4, 3, 0))).toBeLessThan(1e-2);
    const X = 1e100; close(Math.log(4 * X * X) / Math.log(X + 3), 2, 1e-2);
  });
  it('límite con parámetro (10)', () => {
    const f = (x: number, a: number) => (x * x - (1 - a) * x - a) / (x * x - a * a);
    for (const a of [-3, -1, -0.5, 0, 0.5, 0.9]) expect(f(a + 1e-7, a)).toBeLessThan(-1e5);
    for (const a of [1.1, 2, 5]) expect(f(a + 1e-7, a)).toBeGreaterThan(1e5);
    close(f(1 + 1e-7, 1), 1);
  });
  it('tangentes (11, 12)', () => {
    const f = (x: number) => x / (x * x + 1);
    close((f(2 + 1e-6) - f(2 - 1e-6)) / 2e-6, -3 / 25, 1e-6);
    close(f(2), (-3 * 2 + 16) / 25, 1e-12);
    const g = (x: number) => 3 * x * x - 2 * x + 1, gp = (x: number) => 6 * x - 2;
    for (const a of [1, 3]) close(g(a) + gp(a) * (2 - a), 6, 1e-12);
    expect(g(2)).toBeGreaterThan(6);
  });
});

function studentString(f: Field): string | null {
  switch (f.kind) {
    case 'interval': { const s = setStr(f.want); return /\d\.\d/.test(s) ? null : s; }
    case 'number': return f.want.toPrecision(17);
    case 'list': return f.want.length ? f.want.map((w) => w.toPrecision(17)).join(', ') : '∅';
    case 'limit': return f.want === null ? 'no existe' : f.want === Infinity ? 'inf' : f.want === -Infinity ? '-inf' : f.want.toPrecision(17);
    case 'point': return f.want === null ? '∅' : `(${f.want[0]}, ${f.want[1]})`;
    case 'choice': return String(f.want);
    case 'expr': return null;
  }
}

describe('generadores', () => {
  for (const g of GENERATORS) {
    for (const level of [1, 2, 3] as const) {
      it(`${g.id} nivel ${level}`, () => {
        for (let seed = 1; seed <= 400; seed++) {
          const p = g.gen(makeRng(seed * 7919 + level), level);
          expect(p.fields.length).toBeGreaterThan(0);
          expect(p.steps.length).toBeGreaterThan(0);
          for (const f of p.fields) {
            if (f.kind === 'number') expect(isFinite(f.want), `${g.id} L${level} seed ${seed}`).toBe(true);
            if (f.kind === 'limit' && f.want !== null) expect(Number.isNaN(f.want)).toBe(false);
            if (f.kind === 'expr') {
              expect(f.domain.length).toBeGreaterThan(0);
              expect(isFinite(f.want(1.3))).toBe(true);
            }
            const s = studentString(f);
            if (s !== null) expect(checkField(f, s).ok, `${g.id} L${level} seed ${seed}: ${s}`).toBe(true);
          }
          // los textos no deben contener restos de plantillas mal formadas
          const txt = JSON.stringify([p.statement, p.fields.map((f) => ('wantTex' in f ? f.wantTex : ''))]);
          expect(txt, `${g.id} L${level} seed ${seed}`).not.toMatch(/undefined|NaN|\+ -|- -/);
        }
      });
    }
  }
});

describe('generadores: detalles', () => {
  it('tangentes desde punto exterior: puntos ordenados', () => {
    for (let seed = 1; seed <= 100; seed++) {
      const p = GENERATORS.find((g) => g.id === 'tangent')!.gen(makeRng(seed), 3);
      const [p1, p2] = p.fields as Extract<Field, { kind: 'point' }>[];
      expect(p1.want![0]).toBeLessThan(p2.want![0]);
    }
  });
});
