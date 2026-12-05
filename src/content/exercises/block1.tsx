import { tx } from '../../i18n/lang';
import type { Exercise } from '../types';
import { S } from '../shared';
import { Plot } from '../../core/Plot';
import { BolzanoWidget } from '../widgets';

const r = String.raw;

const bolzanoStatement = tx(
  r`**Teorema de Bolzano.** Si $g$ es **continua** en $[a, b]$ y $g(a)$, $g(b)$ tienen **signos opuestos**, entonces existe $c \in (a, b)$ con $g(c) = 0$.`,
  r`**Teorema de Bolzano.** Si $g$ és **contínua** a $[a, b]$ i $g(a)$, $g(b)$ tenen **signes oposats**, aleshores existeix $c \in (a, b)$ amb $g(c) = 0$.`,
);

const g1 = (x: number) => x ** 3 - x ** 2 + x + 1;
export const ex1: Exercise = {
  n: 1, block: 1,
  title: tx('Existe $c$ con $f(c) = -1$', 'Existeix $c$ amb $f(c) = -1$'),
  intro: tx(r`Si $f(x) = x^3 - x^2 + x$, demuestra que existe $c$ tal que $f(c) = -1$.`, r`Si $f(x) = x^3 - x^2 + x$, demostreu que existeix $c$ tal que $f(c) = -1$.`),
  gens: ['bolzano'],
  widget: <BolzanoWidget g={g1} intervals={[[-1, 0]]} gTex="g(x) = x^3 - x^2 + x + 1" xr={[-2, 2]} yr={[-4, 4]} />,
  parts: [
    {
      id: '', statement: tx('', ''),
      fields: [
        { kind: 'number', label: tx(r`Con $g(x) = f(x) + 1$, calcula $g(-1)$:`, r`Amb $g(x) = f(x) + 1$, calcula $g(-1)$:`), prefixTex: 'g(-1) =', want: -2, wantTex: '-2' },
        { kind: 'number', label: tx(r`y $g(0)$:`, r`i $g(0)$:`), prefixTex: 'g(0) =', want: 1, wantTex: '1' },
      ],
      steps: [
        tx(r`Pasamos todo a un lado para tener una ecuación del tipo $g(x) = 0$: $$f(c) = -1 \iff c^3 - c^2 + c + 1 = 0.$$ Definimos $g(x) = f(x) + 1 = x^3 - x^2 + x + 1$.`, r`Passem tot a un costat per tenir una equació del tipus $g(x) = 0$: $$f(c) = -1 \iff c^3 - c^2 + c + 1 = 0.$$ Definim $g(x) = f(x) + 1 = x^3 - x^2 + x + 1$.`),
        bolzanoStatement,
        tx(r`$g$ es un **polinomio**, así que es continua en todo $\mathbb{R}$ (en particular en cualquier intervalo cerrado).`, r`$g$ és un **polinomi**, així que és contínua a tot $\mathbb{R}$ (en particular a qualsevol interval tancat).`),
        tx(r`Buscamos un cambio de signo probando valores sencillos: $$g(-1) = -1 - 1 - 1 + 1 = -2 < 0, \qquad g(0) = 1 > 0.$$`, r`Busquem un canvi de signe provant valors senzills: $$g(-1) = -1 - 1 - 1 + 1 = -2 < 0, \qquad g(0) = 1 > 0.$$`),
        S(tx(r`Por Bolzano en $[-1, 0]$ existe $c \in (-1, 0)$ con $g(c) = 0$, es decir, $f(c) = -1$. $\blacksquare$ (Con la bisección de arriba se ve que $c \approx -0{,}5437$.)`, r`Per Bolzano a $[-1, 0]$ existeix $c \in (-1, 0)$ amb $g(c) = 0$, és a dir, $f(c) = -1$. $\blacksquare$ (Amb la bisecció de dalt es veu que $c \approx -0{,}5437$.)`),
          <Plot xr={[-2, 2]} yr={[-4, 3]} fns={[{ f: (x) => x ** 3 - x ** 2 + x, label: 'y = f(x)' }, { f: () => -1, dash: true, label: 'y = −1' }]} points={[{ x: -0.5437, y: -1, color: 'var(--c3)', label: 'c' }]} />),
      ],
    },
  ],
};

const g2 = (x: number) => Math.sin(x) + 2 * x - 1;
export const ex2: Exercise = {
  n: 2, block: 1,
  title: tx(r`Una raíz de $\sin x + 2x - 1$`, r`Una arrel de $\sin x + 2x - 1$`),
  intro: tx(r`Demuestra que $\sin x + 2x - 1 = 0$ tiene al menos una raíz en $\left[0, \frac{\pi}{2}\right]$.`, r`Demostreu que $\sin x + 2x - 1 = 0$ té almenys una arrel a $\left[0, \frac{\pi}{2}\right]$.`),
  gens: ['bolzano'],
  widget: <BolzanoWidget g={g2} intervals={[[0, Math.PI / 2]]} gTex="g(x) = \sin x + 2x - 1" xr={[-0.5, 2]} yr={[-1.5, 3.5]} />,
  parts: [
    {
      id: '', statement: tx('', ''),
      fields: [
        { kind: 'number', label: tx(r`Con $g(x) = \sin x + 2x - 1$, calcula $g(0)$:`, r`Amb $g(x) = \sin x + 2x - 1$, calcula $g(0)$:`), prefixTex: 'g(0) =', want: -1, wantTex: '-1' },
        { kind: 'number', label: tx(r`y $g\left(\frac{\pi}{2}\right)$:`, r`i $g\left(\frac{\pi}{2}\right)$:`), prefixTex: 'g(\\pi/2) =', want: Math.PI, wantTex: '\\pi' },
      ],
      steps: [
        tx(r`Sea $g(x) = \sin x + 2x - 1$. Es suma de funciones continuas ($\sin x$ y un polinomio), luego es **continua** en $\left[0, \frac{\pi}{2}\right]$.`, r`Sigui $g(x) = \sin x + 2x - 1$. És suma de funcions contínues ($\sin x$ i un polinomi), per tant és **contínua** a $\left[0, \frac{\pi}{2}\right]$.`),
        tx(r`Signos en los extremos: $$g(0) = \sin 0 + 0 - 1 = -1 < 0, \qquad g\left(\tfrac{\pi}{2}\right) = 1 + \pi - 1 = \pi > 0.$$`, r`Signes als extrems: $$g(0) = \sin 0 + 0 - 1 = -1 < 0, \qquad g\left(\tfrac{\pi}{2}\right) = 1 + \pi - 1 = \pi > 0.$$`),
        bolzanoStatement,
        S(tx(r`Por Bolzano existe $c \in \left(0, \frac{\pi}{2}\right)$ con $\sin c + 2c - 1 = 0$. $\blacksquare$ (Numéricamente $c \approx 0{,}3354$.)`, r`Per Bolzano existeix $c \in \left(0, \frac{\pi}{2}\right)$ amb $\sin c + 2c - 1 = 0$. $\blacksquare$ (Numèricament $c \approx 0{,}3354$.)`),
          <Plot xr={[-0.5, 2]} yr={[-1.5, 3.5]} fns={[{ f: g2, label: 'y = sin x + 2x − 1' }]} vlines={[{ x: 0 }, { x: Math.PI / 2, label: 'π/2' }]} shadeX={[{ a: 0, b: Math.PI / 2 }]} points={[{ x: 0, y: -1 }, { x: Math.PI / 2, y: Math.PI }, { x: 0.33542, y: 0, color: 'var(--c3)', label: 'c' }]} />),
      ],
    },
  ],
};

const g3 = (x: number) => x ** 3 - 3 * x - 1;
const roots3 = [2 * Math.cos((7 * Math.PI) / 9), 2 * Math.cos((13 * Math.PI) / 9), 2 * Math.cos(Math.PI / 9)];
export const ex3: Exercise = {
  n: 3, block: 1,
  title: tx('Tres reales con $x^3 = 3x + 1$', 'Tres reals amb $x^3 = 3x + 1$'),
  intro: tx(r`Demuestra que hay tres números reales tales que su cubo es igual a tres veces el número más 1.`, r`Demostreu que hi ha tres reals tals que el seu cub és igual a tres vegades el nombre més 1.`),
  gens: ['bolzano'],
  widget: <BolzanoWidget g={g3} intervals={[[-2, -1], [-1, 0], [0, 2]]} gTex="g(x) = x^3 - 3x - 1" xr={[-2.5, 2.5]} yr={[-4, 4]} />,
  parts: [
    {
      id: '', statement: tx('', ''),
      fields: [
        { kind: 'number', label: tx(r`Con $g(x) = x^3 - 3x - 1$: $g(-2)$`, r`Amb $g(x) = x^3 - 3x - 1$: $g(-2)$`), prefixTex: 'g(-2) =', want: -3, wantTex: '-3' },
        { kind: 'number', label: tx(r`$g(-1)$`, r`$g(-1)$`), prefixTex: 'g(-1) =', want: 1, wantTex: '1' },
        { kind: 'number', label: tx(r`$g(0)$`, r`$g(0)$`), prefixTex: 'g(0) =', want: -1, wantTex: '-1' },
        { kind: 'number', label: tx(r`$g(2)$`, r`$g(2)$`), prefixTex: 'g(2) =', want: 1, wantTex: '1' },
      ],
      steps: [
        tx(r`Traducimos el enunciado: buscamos $x$ con $$x^3 = 3x + 1 \iff g(x) = x^3 - 3x - 1 = 0.$$ (Con la otra lectura, $x^3 = 3(x+1)$, solo habría **una** raíz real, así que el enunciado se refiere a $3x + 1$.)`, r`Traduïm l’enunciat: busquem $x$ amb $$x^3 = 3x + 1 \iff g(x) = x^3 - 3x - 1 = 0.$$ (Amb l’altra lectura, $x^3 = 3(x+1)$, només hi hauria **una** arrel real, així que l’enunciat es refereix a $3x + 1$.)`),
        tx(r`$g$ es un polinomio, **continua** en $\mathbb{R}$. Hacemos una tabla de valores enteros: $$\begin{array}{c|cccccc} x & -2 & -1 & 0 & 1 & 2 \\ \hline g(x) & -3 & 1 & -1 & -3 & 1 \end{array}$$`, r`$g$ és un polinomi, **contínua** a $\mathbb{R}$. Fem una taula de valors enters: $$\begin{array}{c|cccccc} x & -2 & -1 & 0 & 1 & 2 \\ \hline g(x) & -3 & 1 & -1 & -3 & 1 \end{array}$$`),
        tx(r`Hay **tres cambios de signo**, en tres intervalos **disjuntos**: $$[-2, -1]: \ (-)\to(+) \qquad [-1, 0]: \ (+)\to(-) \qquad [0, 2]: \ (-)\to(+)$$`, r`Hi ha **tres canvis de signe**, en tres intervals **disjunts**: $$[-2, -1]: \ (-)\to(+) \qquad [-1, 0]: \ (+)\to(-) \qquad [0, 2]: \ (-)\to(+)$$`),
        tx(r`Aplicando Bolzano en cada uno obtenemos $c_1 \in (-2, -1)$, $c_2 \in (-1, 0)$ y $c_3 \in (0, 2)$ con $g(c_i) = 0$: **tres reales distintos** (están en intervalos sin puntos comunes). $\blacksquare$`, r`Aplicant Bolzano a cadascun obtenim $c_1 \in (-2, -1)$, $c_2 \in (-1, 0)$ i $c_3 \in (0, 2)$ amb $g(c_i) = 0$: **tres reals diferents** (són en intervals sense punts comuns). $\blacksquare$`),
        S(tx(r`Un polinomio de grado 3 tiene como mucho 3 raíces, así que son **exactamente** tres: $c_1 \approx -1{,}532$, $c_2 \approx -0{,}347$, $c_3 \approx 1{,}879$.`, r`Un polinomi de grau 3 té com a molt 3 arrels, així que són **exactament** tres: $c_1 \approx -1{,}532$, $c_2 \approx -0{,}347$, $c_3 \approx 1{,}879$.`),
          <Plot xr={[-2.5, 2.5]} yr={[-4, 4]} fns={[{ f: (x) => x ** 3, label: 'y = x³' }, { f: (x) => 3 * x + 1, label: 'y = 3x + 1' }]} points={roots3.map((c, i) => ({ x: c, y: c ** 3, color: 'var(--c3)', label: `c${i + 1}` }))} />),
      ],
    },
  ],
};
