import { tx, type Tx } from '../../i18n/lang';
import type { Exercise, Part } from '../types';
import type { Field } from '../../core/AnswerBox';
import { L, S } from '../shared';
import { Plot } from '../../core/Plot';
import { ApproachTable, Ex10Widget } from '../widgets';

const r = String.raw;
const same = (s: string): Tx => tx(s, s);
const lim = (want: number | null, wantTex: string): Field[] => [{ kind: 'limit', label: L.limit, want, wantTex }];
const P = (id: string, st: string, fields: Field[], steps: Part['steps'], widget?: Part['widget']): Part => ({ id, statement: same(`$${st}$`), fields, steps, widget });

export const ex9: Exercise = {
  n: 9, block: 3,
  title: tx('Cálculo de límites', 'Càlcul de límits'),
  intro: tx('Calcula los límites siguientes:', 'Calculeu els límits següents:'),
  gens: ['lim00', 'limInf'],
  parts: [
    P('a', r`\lim_{x \to 3} \dfrac{x^2 - 9}{x - 3}`, lim(6, '6'), [
      tx(r`Sustituyendo: $\frac{9 - 9}{3 - 3} = \frac{0}{0}$, **indeterminación**. Hay que factorizar para encontrar el factor $(x - 3)$ común.`, r`Substituint: $\frac{9 - 9}{3 - 3} = \frac{0}{0}$, **indeterminació**. Cal factoritzar per trobar el factor $(x - 3)$ comú.`),
      tx(r`Diferencia de cuadrados: $$\lim_{x \to 3} \frac{(x - 3)(x + 3)}{x - 3} = \lim_{x \to 3} (x + 3) = 6$$ (podemos simplificar porque en el límite $x \neq 3$).`, r`Diferència de quadrats: $$\lim_{x \to 3} \frac{(x - 3)(x + 3)}{x - 3} = \lim_{x \to 3} (x + 3) = 6$$ (podem simplificar perquè al límit $x \neq 3$).`),
      <Plot xr={[-1, 6]} yr={[-1, 10]} fns={[{ f: (x) => (x * x - 9) / (x - 3), label: 'y = (x²−9)/(x−3)' }]} points={[{ x: 3, y: 6, open: true, label: '(3, 6)' }]} />,
    ]),
    P('b', r`\lim_{x \to 1} \dfrac{2x^3 - 14x^2 + 12x}{x^3 - 10x^2 + 27x - 18}`, lim(-1, '-1'), [
      tx(r`Numerador en $x=1$: $2 - 14 + 12 = 0$. Denominador: $1 - 10 + 27 - 18 = 0$. Indeterminación $\frac00$: los dos tienen el factor $(x - 1)$.`, r`Numerador a $x=1$: $2 - 14 + 12 = 0$. Denominador: $1 - 10 + 27 - 18 = 0$. Indeterminació $\frac00$: tots dos tenen el factor $(x - 1)$.`),
      tx(r`Numerador: $2x^3 - 14x^2 + 12x = 2x(x^2 - 7x + 6) = 2x(x - 1)(x - 6)$.`, r`Numerador: $2x^3 - 14x^2 + 12x = 2x(x^2 - 7x + 6) = 2x(x - 1)(x - 6)$.`),
      tx(r`Denominador por Ruffini con $x = 1$: $$\begin{array}{c|cccc} & 1 & -10 & 27 & -18 \\ 1 & & 1 & -9 & 18 \\ \hline & 1 & -9 & 18 & 0 \end{array}$$ $x^3 - 10x^2 + 27x - 18 = (x - 1)(x^2 - 9x + 18) = (x - 1)(x - 3)(x - 6)$.`, r`Denominador per Ruffini amb $x = 1$: $$\begin{array}{c|cccc} & 1 & -10 & 27 & -18 \\ 1 & & 1 & -9 & 18 \\ \hline & 1 & -9 & 18 & 0 \end{array}$$ $x^3 - 10x^2 + 27x - 18 = (x - 1)(x^2 - 9x + 18) = (x - 1)(x - 3)(x - 6)$.`),
      tx(r`$$\lim_{x \to 1} \frac{2x(x - 1)(x - 6)}{(x - 1)(x - 3)(x - 6)} = \lim_{x \to 1} \frac{2x}{x - 3} = \frac{2}{-2} = -1$$`, r`$$\lim_{x \to 1} \frac{2x(x - 1)(x - 6)}{(x - 1)(x - 3)(x - 6)} = \lim_{x \to 1} \frac{2x}{x - 3} = \frac{2}{-2} = -1$$`),
    ]),
    P('c', r`\lim_{h \to 0} \dfrac{(x + h)^2 - x^2}{h}`,
      [{ kind: 'expr', label: tx('Resultado (en función de $x$):', 'Resultat (en funció de $x$):'), want: (x) => 2 * x, domain: [{ a: -5, b: 5 }], wantTex: '2x' }], [
      tx(r`La variable es $h$; $x$ es fija. Sustituyendo $h = 0$: $\frac{x^2 - x^2}{0} = \frac00$.`, r`La variable és $h$; $x$ és fixa. Substituint $h = 0$: $\frac{x^2 - x^2}{0} = \frac00$.`),
      tx(r`Desarrollamos el cuadrado: $$\frac{x^2 + 2xh + h^2 - x^2}{h} = \frac{h(2x + h)}{h} = 2x + h$$`, r`Desenvolupem el quadrat: $$\frac{x^2 + 2xh + h^2 - x^2}{h} = \frac{h(2x + h)}{h} = 2x + h$$`),
      tx(r`$$\lim_{h \to 0} (2x + h) = 2x$$ Es la **derivada** de $x^2$ por la definición: $(x^2)' = 2x$.`, r`$$\lim_{h \to 0} (2x + h) = 2x$$ És la **derivada** de $x^2$ per la definició: $(x^2)' = 2x$.`),
    ]),
    P('d', r`\lim_{x \to 4} \dfrac{\sqrt{x} - \sqrt{4}}{x - 4}`, lim(0.25, '\\frac14'), [
      tx(r`$\frac{2 - 2}{0} = \frac00$. Con raíces: multiplicamos y dividimos por el **conjugado** $\sqrt x + 2$.`, r`$\frac{2 - 2}{0} = \frac00$. Amb arrels: multipliquem i dividim pel **conjugat** $\sqrt x + 2$.`),
      tx(r`$$\frac{(\sqrt x - 2)(\sqrt x + 2)}{(x - 4)(\sqrt x + 2)} = \frac{x - 4}{(x - 4)(\sqrt x + 2)} = \frac{1}{\sqrt x + 2}$$`, r`$$\frac{(\sqrt x - 2)(\sqrt x + 2)}{(x - 4)(\sqrt x + 2)} = \frac{x - 4}{(x - 4)(\sqrt x + 2)} = \frac{1}{\sqrt x + 2}$$`),
      tx(r`$$\lim_{x \to 4} \frac{1}{\sqrt x + 2} = \frac{1}{2 + 2} = \frac14$$ (Otra forma: $x - 4 = (\sqrt x - 2)(\sqrt x + 2)$ y se simplifica igual.)`, r`$$\lim_{x \to 4} \frac{1}{\sqrt x + 2} = \frac{1}{2 + 2} = \frac14$$ (Una altra manera: $x - 4 = (\sqrt x - 2)(\sqrt x + 2)$ i se simplifica igual.)`),
    ]),
    P('e', r`\lim_{h \to 0} \dfrac{\sqrt{x + h} - \sqrt{x}}{h}`,
      [{ kind: 'expr', label: tx('Resultado (en función de $x$, para $x > 0$):', 'Resultat (en funció de $x$, per a $x > 0$):'), want: (x) => 1 / (2 * Math.sqrt(x)), domain: [{ a: 0.2, b: 9 }], wantTex: '\\frac{1}{2\\sqrt{x}}' }], [
      tx(r`$\frac{\sqrt x - \sqrt x}{0} = \frac00$. Conjugado: $\sqrt{x + h} + \sqrt x$.`, r`$\frac{\sqrt x - \sqrt x}{0} = \frac00$. Conjugat: $\sqrt{x + h} + \sqrt x$.`),
      tx(r`$$\frac{(x + h) - x}{h\left(\sqrt{x + h} + \sqrt x\right)} = \frac{1}{\sqrt{x + h} + \sqrt x}$$`, r`$$\frac{(x + h) - x}{h\left(\sqrt{x + h} + \sqrt x\right)} = \frac{1}{\sqrt{x + h} + \sqrt x}$$`),
      tx(r`Para $x > 0$: $$\lim_{h \to 0} \frac{1}{\sqrt{x + h} + \sqrt x} = \frac{1}{2\sqrt x}$$ Es la derivada de $\sqrt x$. (En $x = 0$ el límite por la derecha es $+\infty$.)`, r`Per a $x > 0$: $$\lim_{h \to 0} \frac{1}{\sqrt{x + h} + \sqrt x} = \frac{1}{2\sqrt x}$$ És la derivada de $\sqrt x$. (A $x = 0$ el límit per la dreta és $+\infty$.)`),
    ]),
    P('f', r`\lim_{x \to 0} \dfrac{1}{2 + e^{1/x}}`, [
      { kind: 'limit', label: L.left, want: 0.5, wantTex: '\\frac12' },
      { kind: 'limit', label: L.right, want: 0, wantTex: '0' },
      { kind: 'limit', label: tx('Límite (si no existe, ∄):', 'Límit (si no existeix, ∄):'), want: null, wantTex: '\\nexists' },
    ], [
      tx(r`El exponente $\frac1x$ tiene comportamiento distinto a cada lado: hay que hacer **límites laterales**.`, r`L’exponent $\frac1x$ té comportament diferent a cada costat: cal fer **límits laterals**.`),
      tx(r`$x \to 0^-$: $\frac1x \to -\infty$, $e^{1/x} \to 0$: $$\lim_{x \to 0^-} \frac{1}{2 + e^{1/x}} = \frac{1}{2 + 0} = \frac12$$`, r`$x \to 0^-$: $\frac1x \to -\infty$, $e^{1/x} \to 0$: $$\lim_{x \to 0^-} \frac{1}{2 + e^{1/x}} = \frac{1}{2 + 0} = \frac12$$`),
      tx(r`$x \to 0^+$: $\frac1x \to +\infty$, $e^{1/x} \to +\infty$: $$\lim_{x \to 0^+} \frac{1}{2 + e^{1/x}} = \frac{1}{+\infty} = 0$$`, r`$x \to 0^+$: $\frac1x \to +\infty$, $e^{1/x} \to +\infty$: $$\lim_{x \to 0^+} \frac{1}{2 + e^{1/x}} = \frac{1}{+\infty} = 0$$`),
      S(tx(r`$\frac12 \neq 0$: el límite **no existe**.`, r`$\frac12 \neq 0$: el límit **no existeix**.`),
        <Plot xr={[-4, 4]} yr={[-0.3, 0.8]} fns={[{ f: (x) => 1 / (2 + Math.exp(1 / x)), domain: [-9, -1e-9], label: 'y = 1/(2 + e^{1/x})' }, { f: (x) => 1 / (2 + Math.exp(1 / x)), domain: [1e-9, 9], color: 'var(--c1)' }]} points={[{ x: 0, y: 0.5, open: true }, { x: 0, y: 0, open: true }]} />),
    ], <ApproachTable f={(x) => 1 / (2 + Math.exp(1 / x))} a={0} fTex="\frac{1}{2+e^{1/x}}" />),
    P('g', r`\lim_{x \to 1} \left(x^4 - 3x^3 + 4\right)^{\frac{1}{(x - 1)^4}}`, lim(Infinity, '+\\infty'), [
      tx(r`Antes de nada, miramos qué tipo es. La **base** tiende a $1 - 3 + 4 = 2$ y el **exponente** $\frac{1}{(x-1)^4} \to \frac{1}{0^+} = +\infty$ (la potencia cuarta es positiva a los dos lados).`, r`Abans de res, mirem de quin tipus és. La **base** tendeix a $1 - 3 + 4 = 2$ i l’**exponent** $\frac{1}{(x-1)^4} \to \frac{1}{0^+} = +\infty$ (la potència quarta és positiva als dos costats).`),
      tx(r`No es una indeterminación: es $2^{+\infty}$, y como la base es mayor que $1$: $$\lim_{x \to 1} \left(x^4 - 3x^3 + 4\right)^{\frac{1}{(x - 1)^4}} = 2^{+\infty} = +\infty$$`, r`No és una indeterminació: és $2^{+\infty}$, i com que la base és més gran que $1$: $$\lim_{x \to 1} \left(x^4 - 3x^3 + 4\right)^{\frac{1}{(x - 1)^4}} = 2^{+\infty} = +\infty$$`),
      tx(r`⚠️ Cuidado con aplicar la "fórmula del $1^\infty$" sin comprobar: aquí la base **no** tiende a $1$.`, r`⚠️ Compte amb aplicar la "fórmula de l’$1^\infty$" sense comprovar: aquí la base **no** tendeix a $1$.`),
    ]),
    P('h', r`\lim_{x \to 1} \left(3x^5 - 2\right)^{\frac{-2}{x - 1}}`, lim(Math.exp(-30), 'e^{-30}'), [
      tx(r`Base: $3 - 2 = 1$. Exponente: $\frac{-2}{x - 1} \to \pm\infty$. Indeterminación **$1^\infty$**.`, r`Base: $3 - 2 = 1$. Exponent: $\frac{-2}{x - 1} \to \pm\infty$. Indeterminació **$1^\infty$**.`),
      tx(r`Si $f \to 1$ y $g \to \infty$: $\ \lim f^{\,g} = e^{\lim g\,(f - 1)}$. Aquí $$\lim_{x \to 1} \frac{-2}{x - 1}\left(3x^5 - 2 - 1\right) = \lim_{x \to 1} \frac{-6\,(x^5 - 1)}{x - 1}$$`, r`Si $f \to 1$ i $g \to \infty$: $\ \lim f^{\,g} = e^{\lim g\,(f - 1)}$. Aquí $$\lim_{x \to 1} \frac{-2}{x - 1}\left(3x^5 - 2 - 1\right) = \lim_{x \to 1} \frac{-6\,(x^5 - 1)}{x - 1}$$`),
      tx(r`$x^5 - 1 = (x - 1)(x^4 + x^3 + x^2 + x + 1)$, así que $$\lim_{x \to 1} -6\,(x^4 + x^3 + x^2 + x + 1) = -6 \cdot 5 = -30$$`, r`$x^5 - 1 = (x - 1)(x^4 + x^3 + x^2 + x + 1)$, així que $$\lim_{x \to 1} -6\,(x^4 + x^3 + x^2 + x + 1) = -6 \cdot 5 = -30$$`),
      tx(r`$$\lim_{x \to 1} \left(3x^5 - 2\right)^{\frac{-2}{x - 1}} = e^{-30}$$ (igual por los dos lados, así que el límite existe).`, r`$$\lim_{x \to 1} \left(3x^5 - 2\right)^{\frac{-2}{x - 1}} = e^{-30}$$ (igual pels dos costats, així que el límit existeix).`),
    ]),
    P('i', r`\lim_{x \to \infty} \dfrac{2x^5 - x^3 - 5x^2}{2x^2 + 3x - 7}`, lim(Infinity, '+\\infty'), [
      tx(r`Indeterminación $\frac{\infty}{\infty}$ con polinomios: mandan los **términos de mayor grado**.`, r`Indeterminació $\frac{\infty}{\infty}$ amb polinomis: manen els **termes de grau més alt**.`),
      tx(r`$$\lim_{x \to \infty} \frac{2x^5}{2x^2} = \lim_{x \to \infty} x^3 = +\infty$$ (grado del numerador $5 >$ grado del denominador $2$, coeficientes del mismo signo).`, r`$$\lim_{x \to \infty} \frac{2x^5}{2x^2} = \lim_{x \to \infty} x^3 = +\infty$$ (grau del numerador $5 >$ grau del denominador $2$, coeficients del mateix signe).`),
    ]),
    P('j', r`\lim_{x \to \infty} \dfrac{2x^2 - 3x + 5}{3x^3 + 2x - 4}`, lim(0, '0'), [
      tx(r`$\frac{\infty}{\infty}$. Grado del numerador $2 <$ grado del denominador $3$: $$\lim_{x \to \infty} \frac{2x^2}{3x^3} = \lim_{x \to \infty} \frac{2}{3x} = 0$$`, r`$\frac{\infty}{\infty}$. Grau del numerador $2 <$ grau del denominador $3$: $$\lim_{x \to \infty} \frac{2x^2}{3x^3} = \lim_{x \to \infty} \frac{2}{3x} = 0$$`),
    ]),
    P('k', r`\lim_{x \to \infty} \dfrac{-5x^2 - 7x - 3}{3x^2 + 5x - 6}`, lim(-5 / 3, '-\\frac53'), [
      tx(r`$\frac{\infty}{\infty}$ con el **mismo grado**: el límite es el cociente de los coeficientes principales. Dividiendo entre $x^2$: $$\lim_{x \to \infty} \frac{-5 - \frac7x - \frac{3}{x^2}}{3 + \frac5x - \frac{6}{x^2}} = -\frac{5}{3}$$`, r`$\frac{\infty}{\infty}$ amb el **mateix grau**: el límit és el quocient dels coeficients principals. Dividint entre $x^2$: $$\lim_{x \to \infty} \frac{-5 - \frac7x - \frac{3}{x^2}}{3 + \frac5x - \frac{6}{x^2}} = -\frac{5}{3}$$`),
    ]),
    P('l', r`\lim_{x \to -\infty} \left(\sqrt{x^2 - 3x} + x\right)`, lim(1.5, '\\frac32'), [
      tx(r`Cuando $x \to -\infty$: $\sqrt{x^2 - 3x} \to +\infty$ y $x \to -\infty$. Indeterminación $\infty - \infty$.`, r`Quan $x \to -\infty$: $\sqrt{x^2 - 3x} \to +\infty$ i $x \to -\infty$. Indeterminació $\infty - \infty$.`),
      tx(r`Cambio $x = -t$ con $t \to +\infty$ (más cómodo para no equivocarse con los signos): $$\lim_{t \to +\infty} \left(\sqrt{t^2 + 3t} - t\right)$$`, r`Canvi $x = -t$ amb $t \to +\infty$ (més còmode per no equivocar-se amb els signes): $$\lim_{t \to +\infty} \left(\sqrt{t^2 + 3t} - t\right)$$`),
      tx(r`Conjugado: $$\frac{(t^2 + 3t) - t^2}{\sqrt{t^2 + 3t} + t} = \frac{3t}{\sqrt{t^2 + 3t} + t} = \frac{3}{\sqrt{1 + \frac3t} + 1} \longrightarrow \frac{3}{2}$$`, r`Conjugat: $$\frac{(t^2 + 3t) - t^2}{\sqrt{t^2 + 3t} + t} = \frac{3t}{\sqrt{t^2 + 3t} + t} = \frac{3}{\sqrt{1 + \frac3t} + 1} \longrightarrow \frac{3}{2}$$`),
      S(tx(r`$$\lim_{x \to -\infty} \left(\sqrt{x^2 - 3x} + x\right) = \frac32$$`, r`$$\lim_{x \to -\infty} \left(\sqrt{x^2 - 3x} + x\right) = \frac32$$`),
        <Plot xr={[-40, 0]} yr={[-1, 3]} fns={[{ f: (x) => Math.sqrt(x * x - 3 * x) + x, label: 'y = √(x²−3x) + x' }, { f: () => 1.5, dash: true, label: 'y = 3/2' }]} />),
    ]),
    P('m', r`\lim_{x \to +\infty} \left(\sqrt{x + 1} - \sqrt{x}\right)`, lim(0, '0'), [
      tx(r`$\infty - \infty$. Conjugado: $$\sqrt{x + 1} - \sqrt x = \frac{(x + 1) - x}{\sqrt{x + 1} + \sqrt x} = \frac{1}{\sqrt{x + 1} + \sqrt x}$$`, r`$\infty - \infty$. Conjugat: $$\sqrt{x + 1} - \sqrt x = \frac{(x + 1) - x}{\sqrt{x + 1} + \sqrt x} = \frac{1}{\sqrt{x + 1} + \sqrt x}$$`),
      tx(r`$$\lim_{x \to +\infty} \frac{1}{\sqrt{x + 1} + \sqrt x} = \frac{1}{+\infty} = 0$$`, r`$$\lim_{x \to +\infty} \frac{1}{\sqrt{x + 1} + \sqrt x} = \frac{1}{+\infty} = 0$$`),
    ]),
    P('n', r`\lim_{x \to +\infty} \left(\sqrt{x^2 + 2x} - \sqrt{3x}\right)`, lim(Infinity, '+\\infty'), [
      tx(r`$\infty - \infty$, pero los dos términos **no son del mismo orden**: $\sqrt{x^2 + 2x} \approx x$ mientras que $\sqrt{3x} \approx \sqrt3\,\sqrt x$, que crece mucho más despacio.`, r`$\infty - \infty$, però els dos termes **no són del mateix ordre**: $\sqrt{x^2 + 2x} \approx x$ mentre que $\sqrt{3x} \approx \sqrt3\,\sqrt x$, que creix molt més a poc a poc.`),
      tx(r`Sacamos factor común $\sqrt x$: $$\sqrt{x^2 + 2x} - \sqrt{3x} = \sqrt x\left(\sqrt{x + 2} - \sqrt3\right) \longrightarrow (+\infty)\cdot(+\infty) = +\infty$$`, r`Traiem factor comú $\sqrt x$: $$\sqrt{x^2 + 2x} - \sqrt{3x} = \sqrt x\left(\sqrt{x + 2} - \sqrt3\right) \longrightarrow (+\infty)\cdot(+\infty) = +\infty$$`),
      tx(r`(Con el conjugado también sale: $\frac{x^2 - x}{\sqrt{x^2 + 2x} + \sqrt{3x}}$, grado $2$ arriba contra grado $1$ abajo $\Rightarrow +\infty$.)`, r`(Amb el conjugat també surt: $\frac{x^2 - x}{\sqrt{x^2 + 2x} + \sqrt{3x}}$, grau $2$ a dalt contra grau $1$ a baix $\Rightarrow +\infty$.)`),
    ]),
    {
      id: 'o', statement: same(r`$\lim_{x \to +\infty} \left(x^2 - \sqrt{x^3 + a}\,\sqrt{x + b}\right)$`),
      fields: [
        { kind: 'limit', label: tx('Si $b > 0$:', 'Si $b > 0$:'), want: -Infinity, wantTex: '-\\infty' },
        { kind: 'limit', label: tx('Si $b = 0$:', 'Si $b = 0$:'), want: 0, wantTex: '0' },
        { kind: 'limit', label: tx('Si $b < 0$:', 'Si $b < 0$:'), want: Infinity, wantTex: '+\\infty' },
      ],
      steps: [
        tx(r`$\infty - \infty$. Juntamos las raíces: $\sqrt{x^3 + a}\,\sqrt{x + b} = \sqrt{(x^3 + a)(x + b)} = \sqrt{x^4 + bx^3 + ax + ab}$ (para $x$ grande todo es positivo).`, r`$\infty - \infty$. Ajuntem les arrels: $\sqrt{x^3 + a}\,\sqrt{x + b} = \sqrt{(x^3 + a)(x + b)} = \sqrt{x^4 + bx^3 + ax + ab}$ (per a $x$ gran tot és positiu).`),
        tx(r`Conjugado: $$x^2 - \sqrt{x^4 + bx^3 + ax + ab} = \frac{x^4 - (x^4 + bx^3 + ax + ab)}{x^2 + \sqrt{x^4 + bx^3 + ax + ab}} = \frac{-bx^3 - ax - ab}{x^2 + \sqrt{x^4 + \dots}}$$`, r`Conjugat: $$x^2 - \sqrt{x^4 + bx^3 + ax + ab} = \frac{x^4 - (x^4 + bx^3 + ax + ab)}{x^2 + \sqrt{x^4 + bx^3 + ax + ab}} = \frac{-bx^3 - ax - ab}{x^2 + \sqrt{x^4 + \dots}}$$`),
        tx(r`El denominador se comporta como $2x^2$. **El resultado depende de $b$** (el valor de $a$ no influye):`, r`El denominador es comporta com $2x^2$. **El resultat depèn de $b$** (el valor de $a$ no hi influeix):`),
        tx(r`- Si $b \neq 0$: arriba manda $-bx^3$ (grado 3 > 2): $\displaystyle \lim = \lim \frac{-bx^3}{2x^2} = \lim -\frac{b}{2}x = \begin{cases} -\infty & b > 0 \\ +\infty & b < 0 \end{cases}$

- Si $b = 0$: queda $\dfrac{-ax}{x^2 + \sqrt{x^4 + ax}} \to 0$ (grado 1 contra grado 2).`, r`- Si $b \neq 0$: a dalt mana $-bx^3$ (grau 3 > 2): $\displaystyle \lim = \lim \frac{-bx^3}{2x^2} = \lim -\frac{b}{2}x = \begin{cases} -\infty & b > 0 \\ +\infty & b < 0 \end{cases}$

- Si $b = 0$: queda $\dfrac{-ax}{x^2 + \sqrt{x^4 + ax}} \to 0$ (grau 1 contra grau 2).`),
        S(tx(r`**Resumen:** $-\infty$ si $b > 0$; $\ 0$ si $b = 0$; $\ +\infty$ si $b < 0$ (para cualquier $a$).`, r`**Resum:** $-\infty$ si $b > 0$; $\ 0$ si $b = 0$; $\ +\infty$ si $b < 0$ (per a qualsevol $a$).`),
          <Plot xr={[0, 30]} yr={[-12, 12]} fns={[
            { f: (x) => x * x - Math.sqrt(x ** 3 + 2) * Math.sqrt(x + 1), label: 'a = 2, b = 1' },
            { f: (x) => x * x - Math.sqrt(x ** 3 + 2) * Math.sqrt(x), label: 'a = 2, b = 0' },
            { f: (x) => x * x - Math.sqrt(x ** 3 + 2) * Math.sqrt(x - 1), label: 'a = 2, b = −1' },
          ]} />),
      ],
    },
    P('p', r`\lim_{x \to +\infty} \dfrac{\log(4x^2 + 5x + 7)}{\log(x + 3)}`, lim(2, '2'), [
      tx(r`$\frac{\infty}{\infty}$. Sacamos la potencia dominante dentro de cada logaritmo y usamos $\log(AB) = \log A + \log B$: $$\log(4x^2 + 5x + 7) = \log\left[x^2\left(4 + \tfrac5x + \tfrac{7}{x^2}\right)\right] = 2\log x + \log\left(4 + \tfrac5x + \tfrac{7}{x^2}\right)$$ $$\log(x + 3) = \log x + \log\left(1 + \tfrac3x\right)$$`, r`$\frac{\infty}{\infty}$. Traiem la potència dominant dins de cada logaritme i fem servir $\log(AB) = \log A + \log B$: $$\log(4x^2 + 5x + 7) = \log\left[x^2\left(4 + \tfrac5x + \tfrac{7}{x^2}\right)\right] = 2\log x + \log\left(4 + \tfrac5x + \tfrac{7}{x^2}\right)$$ $$\log(x + 3) = \log x + \log\left(1 + \tfrac3x\right)$$`),
      tx(r`Dividimos numerador y denominador entre $\log x \to \infty$: $$\lim_{x \to +\infty} \frac{2 + \frac{\log(4 + \dots)}{\log x}}{1 + \frac{\log(1 + 3/x)}{\log x}} = \frac{2 + \frac{\log 4}{\infty}}{1 + \frac{0}{\infty}} = 2$$ (vale para logaritmos en cualquier base).`, r`Dividim numerador i denominador entre $\log x \to \infty$: $$\lim_{x \to +\infty} \frac{2 + \frac{\log(4 + \dots)}{\log x}}{1 + \frac{\log(1 + 3/x)}{\log x}} = \frac{2 + \frac{\log 4}{\infty}}{1 + \frac{0}{\infty}} = 2$$ (val per a logaritmes en qualsevol base).`),
      tx(r`⚠️ Converge **muy despacio** (por ejemplo, en $x = 10^6$ el cociente aún vale $\approx 2{,}1$): los logaritmos crecen lentamente.`, r`⚠️ Convergeix **molt a poc a poc** (per exemple, a $x = 10^6$ el quocient encara val $\approx 2{,}1$): els logaritmes creixen lentament.`),
    ]),
  ],
};

export const ex10: Exercise = {
  n: 10, block: 3,
  title: tx('Límite con parámetro', 'Límit amb paràmetre'),
  intro: tx(r`Encuentra el valor del siguiente límite para los distintos valores de $a$: $$\lim_{x \to a^+} \frac{x^2 - (1 - a)x - a}{x^2 - a^2}.$$`, r`Troba el valor del següent límit pels diferents valors de $a$: $$\lim_{x \to a^+} \frac{x^2 - (1 - a)x - a}{x^2 - a^2}.$$`),
  gens: ['lim00'],
  widget: <Ex10Widget />,
  parts: [
    {
      id: '', statement: tx('', ''),
      fields: [
        { kind: 'limit', label: tx('Si $a < 1$:', 'Si $a < 1$:'), want: -Infinity, wantTex: '-\\infty' },
        { kind: 'limit', label: tx('Si $a = 1$:', 'Si $a = 1$:'), want: 1, wantTex: '1' },
        { kind: 'limit', label: tx('Si $a > 1$:', 'Si $a > 1$:'), want: Infinity, wantTex: '+\\infty' },
      ],
      steps: [
        tx(r`Factorizamos. Numerador: $x^2 - x + ax - a = x(x - 1) + a(x - 1) = (x + a)(x - 1)$. Denominador: $x^2 - a^2 = (x - a)(x + a)$.`, r`Factoritzem. Numerador: $x^2 - x + ax - a = x(x - 1) + a(x - 1) = (x + a)(x - 1)$. Denominador: $x^2 - a^2 = (x - a)(x + a)$.`),
        tx(r`Para $x$ cerca de $a$ (y $x \neq -a$) simplificamos: $$\frac{(x + a)(x - 1)}{(x - a)(x + a)} = \frac{x - 1}{x - a}.$$ Cuando $x \to a^+$, el denominador $x - a \to 0^+$ y el numerador $\to a - 1$.`, r`Per a $x$ a prop de $a$ (i $x \neq -a$) simplifiquem: $$\frac{(x + a)(x - 1)}{(x - a)(x + a)} = \frac{x - 1}{x - a}.$$ Quan $x \to a^+$, el denominador $x - a \to 0^+$ i el numerador $\to a - 1$.`),
        tx(r`- **$a > 1$:** $\frac{a - 1}{0^+} = \frac{(+)}{0^+} = +\infty$.
- **$a < 1$:** $\frac{a - 1}{0^+} = \frac{(-)}{0^+} = -\infty$ (incluye $a = 0$, donde la función es $\frac{x-1}{x}$).
- **$a = 1$:** la expresión es $\frac{x - 1}{x - 1} = 1$, así que el límite vale $1$.`, r`- **$a > 1$:** $\frac{a - 1}{0^+} = \frac{(+)}{0^+} = +\infty$.
- **$a < 1$:** $\frac{a - 1}{0^+} = \frac{(-)}{0^+} = -\infty$ (inclou $a = 0$, on la funció és $\frac{x-1}{x}$).
- **$a = 1$:** l’expressió és $\frac{x - 1}{x - 1} = 1$, així que el límit val $1$.`),
        tx(r`$$\lim_{x \to a^+} \frac{x^2 - (1 - a)x - a}{x^2 - a^2} = \begin{cases} -\infty & \text{si } a < 1 \\ 1 & \text{si } a = 1 \\ +\infty & \text{si } a > 1 \end{cases}$$`, r`$$\lim_{x \to a^+} \frac{x^2 - (1 - a)x - a}{x^2 - a^2} = \begin{cases} -\infty & \text{si } a < 1 \\ 1 & \text{si } a = 1 \\ +\infty & \text{si } a > 1 \end{cases}$$`),
      ],
    },
  ],
};
