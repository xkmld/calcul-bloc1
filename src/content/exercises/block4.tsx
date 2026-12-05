import { tx } from '../../i18n/lang';
import type { Exercise } from '../types';
import { L, S } from '../shared';
import { Plot } from '../../core/Plot';

const r = String.raw;

const f11 = (x: number) => x / (x * x + 1);
export const ex11: Exercise = {
  n: 11, block: 4,
  title: tx('Recta tangente en un punto', 'Recta tangent en un punt'),
  intro: tx(r`Sea $f(x) = \dfrac{x}{x^2 + 1}$. Escribe la ecuación de la recta $r$, tangente a la gráfica de la función en el punto de abscisa $x = 2$.`, r`Sigui $f(x) = \dfrac{x}{x^2 + 1}$. Escriviu l’equació de la recta $r$, tangent al gràfic de la funció en el punt d’abscissa $x = 2$.`),
  gens: ['tangent'],
  parts: [
    {
      id: '', statement: tx('', ''),
      fields: [
        { kind: 'number', label: tx('Pendiente:', 'Pendent:'), prefixTex: "f'(2) =", want: -3 / 25, wantTex: '-\\frac{3}{25}' },
        { kind: 'expr', label: L.line, prefixTex: 'y =', want: (x) => (-3 * x + 16) / 25, domain: [{ a: -5, b: 5 }], wantTex: 'y = -\\frac{3}{25}x + \\frac{16}{25}' },
      ],
      steps: [
        tx(r`La recta tangente en $x = a$ es $$y = f(a) + f'(a)\,(x - a).$$ Necesitamos $f(2)$ y $f'(2)$.`, r`La recta tangent a $x = a$ és $$y = f(a) + f'(a)\,(x - a).$$ Necessitem $f(2)$ i $f'(2)$.`),
        tx(r`Punto: $f(2) = \dfrac{2}{4 + 1} = \dfrac25$.`, r`Punt: $f(2) = \dfrac{2}{4 + 1} = \dfrac25$.`),
        tx(r`Derivada (regla del cociente): $$f'(x) = \frac{1\cdot(x^2 + 1) - x\cdot 2x}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2} \quad\Rightarrow\quad f'(2) = \frac{1 - 4}{25} = -\frac{3}{25}$$`, r`Derivada (regla del quocient): $$f'(x) = \frac{1\cdot(x^2 + 1) - x\cdot 2x}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2} \quad\Rightarrow\quad f'(2) = \frac{1 - 4}{25} = -\frac{3}{25}$$`),
        S(tx(r`$$r: \ y = \frac25 - \frac{3}{25}(x - 2) \iff y = -\frac{3}{25}x + \frac{16}{25} \iff 3x + 25y - 16 = 0$$`, r`$$r: \ y = \frac25 - \frac{3}{25}(x - 2) \iff y = -\frac{3}{25}x + \frac{16}{25} \iff 3x + 25y - 16 = 0$$`),
          <Plot xr={[-4, 6]} yr={[-1, 1.2]} fns={[{ f: f11, label: 'y = x/(x²+1)' }, { f: (x) => (-3 * x + 16) / 25, label: 'r: y = −3x/25 + 16/25' }]} points={[{ x: 2, y: 0.4, label: '(2, 2/5)', color: 'var(--c3)' }]} />),
      ],
    },
  ],
};

const f12 = (x: number) => 3 * x * x - 2 * x + 1;
export const ex12: Exercise = {
  n: 12, block: 4,
  title: tx('Tangentes desde un punto exterior', 'Tangents des d’un punt exterior'),
  intro: tx(r`Encuentra los puntos de la curva $f(x) = 3x^2 - 2x + 1$ en los que la recta tangente pasa por el punto $(2, 6)$ (exterior a la curva).`, r`Troba els punts de la corba $f(x) = 3x^2 - 2x + 1$ els quals la recta tangent a ells passa pel punt $(2, 6)$ (exterior a la corba).`),
  gens: ['tangent'],
  parts: [
    {
      id: '', statement: tx('', ''),
      fields: [
        { kind: 'point', label: tx('Punto de tangencia con la abscisa **menor**:', 'Punt de tangència amb l’abscissa **més petita**:'), want: [1, 2], wantTex: '(1, 2)' },
        { kind: 'point', label: tx('Punto de tangencia con la abscisa **mayor**:', 'Punt de tangència amb l’abscissa **més gran**:'), want: [3, 22], wantTex: '(3, 22)' },
      ],
      steps: [
        tx(r`El punto $(2, 6)$ **no** está en la curva ($f(2) = 9 \neq 6$), así que no sirve como punto de tangencia. Llamamos $a$ a la abscisa (desconocida) del punto de tangencia.`, r`El punt $(2, 6)$ **no** és a la corba ($f(2) = 9 \neq 6$), així que no serveix com a punt de tangència. Anomenem $a$ l’abscissa (desconeguda) del punt de tangència.`),
        tx(r`$f'(x) = 6x - 2$. Tangente en $x = a$: $$y = (3a^2 - 2a + 1) + (6a - 2)(x - a)$$`, r`$f'(x) = 6x - 2$. Tangent a $x = a$: $$y = (3a^2 - 2a + 1) + (6a - 2)(x - a)$$`),
        tx(r`Imponemos que pase por $(2, 6)$: $$6 = 3a^2 - 2a + 1 + (6a - 2)(2 - a) = 3a^2 - 2a + 1 + 12a - 6a^2 - 4 + 2a = -3a^2 + 12a - 3$$`, r`Imposem que passi per $(2, 6)$: $$6 = 3a^2 - 2a + 1 + (6a - 2)(2 - a) = 3a^2 - 2a + 1 + 12a - 6a^2 - 4 + 2a = -3a^2 + 12a - 3$$`),
        tx(r`$$3a^2 - 12a + 9 = 0 \iff a^2 - 4a + 3 = 0 \iff (a - 1)(a - 3) = 0 \iff a = 1,\ a = 3$$`, r`$$3a^2 - 12a + 9 = 0 \iff a^2 - 4a + 3 = 0 \iff (a - 1)(a - 3) = 0 \iff a = 1,\ a = 3$$`),
        tx(r`**Puntos:** $f(1) = 2 \Rightarrow (1, 2)$ y $f(3) = 22 \Rightarrow (3, 22)$. Tangentes: $$a = 1:\ y = 2 + 4(x - 1) = 4x - 2, \qquad a = 3:\ y = 22 + 16(x - 3) = 16x - 26$$`, r`**Punts:** $f(1) = 2 \Rightarrow (1, 2)$ i $f(3) = 22 \Rightarrow (3, 22)$. Tangents: $$a = 1:\ y = 2 + 4(x - 1) = 4x - 2, \qquad a = 3:\ y = 22 + 16(x - 3) = 16x - 26$$`),
        S(tx(r`Comprobación: $4\cdot 2 - 2 = 6$ ✓ y $16 \cdot 2 - 26 = 6$ ✓.`, r`Comprovació: $4\cdot 2 - 2 = 6$ ✓ i $16 \cdot 2 - 26 = 6$ ✓.`),
          <Plot xr={[-2, 5]} yr={[-6, 30]} fns={[{ f: f12, label: 'y = 3x² − 2x + 1' }, { f: (x) => 4 * x - 2, label: 'y = 4x − 2' }, { f: (x) => 16 * x - 26, label: 'y = 16x − 26' }]}
            points={[{ x: 2, y: 6, label: '(2, 6)', color: 'var(--c4)' }, { x: 1, y: 2, label: '(1, 2)', color: 'var(--c3)' }, { x: 3, y: 22, label: '(3, 22)', color: 'var(--c3)' }]} />),
      ],
    },
  ],
};
