import { tx } from '../../i18n/lang';
import type { Exercise } from '../types';
import type { Field } from '../../core/AnswerBox';
import { I, L, S } from '../shared';
import { Plot } from '../../core/Plot';
import { NumberLine } from '../../core/NumberLine';
import { ApproachTable } from '../widgets';

const r = String.raw;

const lat = (left: number | null, right: number | null, both: number | null, lt: string, rt: string, bt: string): Field[] => [
  { kind: 'limit', label: L.left, want: left, wantTex: lt },
  { kind: 'limit', label: L.right, want: right, wantTex: rt },
  { kind: 'limit', label: tx('Límite (si no existe, ∄):', 'Límit (si no existeix, ∄):'), want: both, wantTex: bt },
];

const f4a = (x: number) => (5 * x + 2) / (x * x - 1);
const f4b = (x: number) => -3 / (1 + Math.exp(1 / (x - 1)));
const f4c = (x: number) => Math.exp(1 / Math.abs(x));
const f4d = (x: number) => 3 ** (1 / x);

export const ex4: Exercise = {
  n: 4, block: 2,
  title: tx('Límites laterales', 'Límits laterals'),
  intro: tx('Calcula los límites laterales de las siguientes funciones en los puntos que se indican:', 'Calcula els límits laterals de les següents funcions en els punts que s’indica:'),
  gens: ['lateral'],
  parts: [
    {
      id: 'a', statement: tx(r`$f(x) = \dfrac{5x + 2}{x^2 - 1}$ en $x = 1$`, r`$f(x) = \dfrac{5x + 2}{x^2 - 1}$ a $x = 1$`),
      fields: lat(-Infinity, Infinity, null, '-\\infty', '+\\infty', '\\nexists'),
      widget: <ApproachTable f={f4a} a={1} fTex="\frac{5x+2}{x^2-1}" />,
      steps: [
        tx(r`Sustituimos $x = 1$: numerador $5 + 2 = 7$, denominador $1 - 1 = 0$. Es del tipo $\frac{7}{0}$: el límite es **infinito** y solo hay que averiguar el **signo** a cada lado.`, r`Substituïm $x = 1$: numerador $5 + 2 = 7$, denominador $1 - 1 = 0$. És del tipus $\frac{7}{0}$: el límit és **infinit** i només cal esbrinar el **signe** a cada costat.`),
        tx(r`Factorizamos: $x^2 - 1 = (x - 1)(x + 1)$. Cerca de $x = 1$, $x + 1 \approx 2 > 0$, así que el signo del denominador es el de $x - 1$.`, r`Factoritzem: $x^2 - 1 = (x - 1)(x + 1)$. A prop de $x = 1$, $x + 1 \approx 2 > 0$, així que el signe del denominador és el de $x - 1$.`),
        tx(r`$$\lim_{x \to 1^-} \frac{5x+2}{x^2-1} = \frac{7}{0^-} = -\infty, \qquad \lim_{x \to 1^+} \frac{5x+2}{x^2-1} = \frac{7}{0^+} = +\infty$$`, r`$$\lim_{x \to 1^-} \frac{5x+2}{x^2-1} = \frac{7}{0^-} = -\infty, \qquad \lim_{x \to 1^+} \frac{5x+2}{x^2-1} = \frac{7}{0^+} = +\infty$$`),
        S(tx(r`Los laterales son distintos: $\lim_{x\to 1} f(x)$ **no existe** ($x = 1$ es una asíntota vertical).`, r`Els laterals són diferents: $\lim_{x\to 1} f(x)$ **no existeix** ($x = 1$ és una asímptota vertical).`),
          <Plot xr={[-3, 4]} yr={[-12, 12]} fns={[{ f: f4a, label: 'y = (5x+2)/(x²−1)' }]} vlines={[{ x: 1, label: 'x = 1' }, { x: -1 }]} />),
      ],
    },
    {
      id: 'b', statement: tx(r`$f(x) = \dfrac{-3}{1 + e^{\frac{1}{x-1}}}$ en $x = 1$`, r`$f(x) = \dfrac{-3}{1 + e^{\frac{1}{x-1}}}$ a $x = 1$`),
      fields: lat(-3, 0, null, '-3', '0', '\\nexists'),
      widget: <ApproachTable f={f4b} a={1} fTex="\frac{-3}{1+e^{1/(x-1)}}" hs={[0.5, 0.1, 0.05, 0.01]} />,
      steps: [
        tx(r`Todo depende del exponente $\frac{1}{x - 1}$: $$x \to 1^- \Rightarrow x - 1 \to 0^- \Rightarrow \tfrac{1}{x-1} \to -\infty, \qquad x \to 1^+ \Rightarrow \tfrac{1}{x-1} \to +\infty.$$`, r`Tot depèn de l’exponent $\frac{1}{x - 1}$: $$x \to 1^- \Rightarrow x - 1 \to 0^- \Rightarrow \tfrac{1}{x-1} \to -\infty, \qquad x \to 1^+ \Rightarrow \tfrac{1}{x-1} \to +\infty.$$`),
        tx(r`Recordamos: $e^{-\infty} = 0$ y $e^{+\infty} = +\infty$.`, r`Recordem: $e^{-\infty} = 0$ i $e^{+\infty} = +\infty$.`),
        tx(r`$$\lim_{x \to 1^-} f(x) = \frac{-3}{1 + 0} = -3, \qquad \lim_{x \to 1^+} f(x) = \frac{-3}{1 + (+\infty)} = \frac{-3}{+\infty} = 0^-$$`, r`$$\lim_{x \to 1^-} f(x) = \frac{-3}{1 + 0} = -3, \qquad \lim_{x \to 1^+} f(x) = \frac{-3}{1 + (+\infty)} = \frac{-3}{+\infty} = 0^-$$`),
        S(tx(r`Laterales finitos y distintos: **salto** en $x = 1$ y el límite **no existe**.`, r`Laterals finits i diferents: **salt** a $x = 1$ i el límit **no existeix**.`),
          <Plot xr={[-3, 5]} yr={[-4, 1.5]} fns={[{ f: f4b, domain: [-9, 1 - 1e-9], label: 'y = −3/(1+e^{1/(x−1)})' }, { f: f4b, domain: [1 + 1e-9, 9], color: 'var(--c1)' }]} vlines={[{ x: 1, label: 'x = 1' }]} points={[{ x: 1, y: -3, open: true }, { x: 1, y: 0, open: true }]} />),
      ],
    },
    {
      id: 'c', statement: tx(r`$f(x) = e^{\frac{1}{|x|}}$ en $x = 0$`, r`$f(x) = e^{\frac{1}{|x|}}$ a $x = 0$`),
      fields: lat(Infinity, Infinity, Infinity, '+\\infty', '+\\infty', '+\\infty'),
      widget: <ApproachTable f={f4c} a={0} fTex="e^{1/|x|}" hs={[0.5, 0.2, 0.1, 0.05]} />,
      steps: [
        tx(r`$|x| > 0$ a los **dos** lados del $0$, así que $|x| \to 0^+$ tanto si $x \to 0^-$ como si $x \to 0^+$. Por tanto $\frac{1}{|x|} \to +\infty$.`, r`$|x| > 0$ als **dos** costats del $0$, així que $|x| \to 0^+$ tant si $x \to 0^-$ com si $x \to 0^+$. Per tant $\frac{1}{|x|} \to +\infty$.`),
        tx(r`$$\lim_{x \to 0^-} e^{1/|x|} = \lim_{x \to 0^+} e^{1/|x|} = e^{+\infty} = +\infty$$`, r`$$\lim_{x \to 0^-} e^{1/|x|} = \lim_{x \to 0^+} e^{1/|x|} = e^{+\infty} = +\infty$$`),
        S(tx(r`Los dos laterales coinciden: $\lim_{x \to 0} e^{1/|x|} = +\infty$ (asíntota vertical $x = 0$).`, r`Els dos laterals coincideixen: $\lim_{x \to 0} e^{1/|x|} = +\infty$ (asímptota vertical $x = 0$).`),
          <Plot xr={[-4, 4]} yr={[-1, 12]} fns={[{ f: f4c, label: 'y = e^{1/|x|}' }, { f: () => 1, dash: true, color: 'var(--muted)', label: 'y = 1' }]} />),
      ],
    },
    {
      id: 'd', statement: tx(r`$f(x) = 3^{\frac{1}{x}}$ en $x = 0$`, r`$f(x) = 3^{\frac{1}{x}}$ a $x = 0$`),
      fields: lat(0, Infinity, null, '0', '+\\infty', '\\nexists'),
      widget: <ApproachTable f={f4d} a={0} fTex="3^{1/x}" hs={[0.5, 0.2, 0.1, 0.05]} />,
      steps: [
        tx(r`$x \to 0^- \Rightarrow \frac{1}{x} \to -\infty$; $\quad x \to 0^+ \Rightarrow \frac{1}{x} \to +\infty$.`, r`$x \to 0^- \Rightarrow \frac{1}{x} \to -\infty$; $\quad x \to 0^+ \Rightarrow \frac{1}{x} \to +\infty$.`),
        tx(r`Como la base $3 > 1$: $3^{-\infty} = 0$ y $3^{+\infty} = +\infty$. $$\lim_{x \to 0^-} 3^{1/x} = 0, \qquad \lim_{x \to 0^+} 3^{1/x} = +\infty$$`, r`Com que la base $3 > 1$: $3^{-\infty} = 0$ i $3^{+\infty} = +\infty$. $$\lim_{x \to 0^-} 3^{1/x} = 0, \qquad \lim_{x \to 0^+} 3^{1/x} = +\infty$$`),
        S(tx(r`Son distintos: el límite en $x = 0$ **no existe**.`, r`Són diferents: el límit a $x = 0$ **no existeix**.`),
          <Plot xr={[-4, 4]} yr={[-1, 10]} fns={[{ f: f4d, label: 'y = 3^{1/x}' }, { f: () => 1, dash: true, color: 'var(--muted)', label: 'y = 1' }]} points={[{ x: 0, y: 0, open: true }]} />),
      ],
    },
  ],
};

const f5a = (x: number) => (x + 1) / (3 - Math.sqrt(x * x + 5));
const f5b = (x: number) => (x >= 0 && x <= 7 ? 4 - (x - 3) ** 2 : x > 7 && x <= 8 ? 7 * x - 61 : NaN);
const f5c = (x: number) => x + Math.abs(x - 2) / x;
const f5d = (x: number) => (x === 0 ? 0 : x * Math.sin(1 / x));

export const ex5: Exercise = {
  n: 5, block: 2,
  title: tx('Estudio de la continuidad', 'Estudi de la continuïtat'),
  intro: tx('Estudia la continuidad de las siguientes funciones:', 'Estudia la continuïtat de les següents funcions:'),
  gens: ['contSet'],
  parts: [
    {
      id: 'a', statement: tx(r`$f(x) = \dfrac{x + 1}{3 - \sqrt{x^2 + 5}}$`, r`$f(x) = \dfrac{x + 1}{3 - \sqrt{x^2 + 5}}$`),
      fields: [
        { kind: 'interval', label: L.cont, want: I('(-inf,-2) U (-2,2) U (2,inf)') },
        { kind: 'limit', label: tx(r`$\lim_{x \to 2^-} f(x)$:`, r`$\lim_{x \to 2^-} f(x)$:`), want: Infinity, wantTex: '+\\infty' },
        { kind: 'limit', label: tx(r`$\lim_{x \to 2^+} f(x)$:`, r`$\lim_{x \to 2^+} f(x)$:`), want: -Infinity, wantTex: '-\\infty' },
      ],
      steps: [
        tx(r`Es un cociente de funciones continuas ($x^2 + 5 > 0$ siempre, así que la raíz está definida en todo $\mathbb{R}$). Solo puede fallar donde **se anula el denominador**.`, r`És un quocient de funcions contínues ($x^2 + 5 > 0$ sempre, així que l’arrel està definida a tot $\mathbb{R}$). Només pot fallar on **s’anul·la el denominador**.`),
        tx(r`$$3 - \sqrt{x^2 + 5} = 0 \iff \sqrt{x^2 + 5} = 3 \iff x^2 + 5 = 9 \iff x = \pm 2$$`, r`$$3 - \sqrt{x^2 + 5} = 0 \iff \sqrt{x^2 + 5} = 3 \iff x^2 + 5 = 9 \iff x = \pm 2$$`),
        tx(r`En $x = 2$ el numerador vale $3 \neq 0$ y en $x = -2$ vale $-1 \neq 0$: los dos son del tipo $\frac{k}{0}$, **discontinuidades de salto infinito** (asíntotas verticales), no evitables.`, r`A $x = 2$ el numerador val $3 \neq 0$ i a $x = -2$ val $-1 \neq 0$: tots dos són del tipus $\frac{k}{0}$, **discontinuïtats de salt infinit** (asímptotes verticals), no evitables.`),
        tx(r`Signo del denominador: si $|x| < 2$, $\sqrt{x^2+5} < 3$ y es **positivo**; si $|x| > 2$ es **negativo**. Así: $$\lim_{x\to 2^-} f = \frac{3}{0^+} = +\infty, \quad \lim_{x\to 2^+} f = \frac{3}{0^-} = -\infty, \quad \lim_{x\to -2^-} f = \frac{-1}{0^-} = +\infty, \quad \lim_{x\to -2^+} f = \frac{-1}{0^+} = -\infty.$$`, r`Signe del denominador: si $|x| < 2$, $\sqrt{x^2+5} < 3$ i és **positiu**; si $|x| > 2$ és **negatiu**. Així: $$\lim_{x\to 2^-} f = \frac{3}{0^+} = +\infty, \quad \lim_{x\to 2^+} f = \frac{3}{0^-} = -\infty, \quad \lim_{x\to -2^-} f = \frac{-1}{0^-} = +\infty, \quad \lim_{x\to -2^+} f = \frac{-1}{0^+} = -\infty.$$`),
        S(tx(r`**$f$ es continua en $\mathbb{R} \setminus \{-2, 2\}$.**`, r`**$f$ és contínua a $\mathbb{R} \setminus \{-2, 2\}$.**`), <>
          <NumberLine set={I('(-inf,-2) U (-2,2) U (2,inf)')} />
          <Plot xr={[-7, 7]} yr={[-10, 10]} fns={[{ f: f5a, label: 'y = (x+1)/(3−√(x²+5))' }]} vlines={[{ x: -2, label: 'x = −2' }, { x: 2, label: 'x = 2' }]} />
        </>),
      ],
    },
    {
      id: 'b', statement: tx(r`$f(x) = \begin{cases} 4 - (x - 3)^2 & \text{si } 0 \leq x \leq 7 \\ 7x - 61 & \text{si } 7 < x \leq 8 \end{cases}$`, r`$f(x) = \begin{cases} 4 - (x - 3)^2 & \text{si } 0 \leq x \leq 7 \\ 7x - 61 & \text{si } 7 < x \leq 8 \end{cases}$`),
      fields: [{ kind: 'interval', label: L.cont, want: I('[0,8]') }],
      steps: [
        tx(r`El **dominio** es $[0, 8]$. Dentro de cada trozo $f$ es un polinomio, así que es continua en $[0, 7)$ y en $(7, 8]$ (en los extremos $0$ y $8$, continuidad lateral). Solo hay que mirar el punto de unión $x = 7$.`, r`El **domini** és $[0, 8]$. Dins de cada tros $f$ és un polinomi, així que és contínua a $[0, 7)$ i a $(7, 8]$ (als extrems $0$ i $8$, continuïtat lateral). Només cal mirar el punt d’unió $x = 7$.`),
        tx(r`$$f(7) = 4 - 4^2 = -12, \qquad \lim_{x \to 7^-} f(x) = 4 - 16 = -12, \qquad \lim_{x \to 7^+} f(x) = 49 - 61 = -12.$$`, r`$$f(7) = 4 - 4^2 = -12, \qquad \lim_{x \to 7^-} f(x) = 4 - 16 = -12, \qquad \lim_{x \to 7^+} f(x) = 49 - 61 = -12.$$`),
        S(tx(r`Los tres valores coinciden: $f$ es continua en $x = 7$. **$f$ es continua en todo su dominio $[0, 8]$.**`, r`Els tres valors coincideixen: $f$ és contínua a $x = 7$. **$f$ és contínua a tot el seu domini $[0, 8]$.**`),
          <Plot xr={[-1, 9]} yr={[-14, 6]} fns={[{ f: f5b, label: 'y = f(x)' }]} points={[{ x: 7, y: -12, label: '(7, −12)', color: 'var(--c3)' }, { x: 0, y: -5 }, { x: 8, y: -5 }]} />),
      ],
    },
    {
      id: 'c', statement: tx(r`$f(x) = \begin{cases} x + \dfrac{|x - 2|}{x} & \text{si } x \neq 0 \\ 1 & \text{si } x = 0 \end{cases}$`, r`$f(x) = \begin{cases} x + \dfrac{|x - 2|}{x} & \text{si } x \neq 0 \\ 1 & \text{si } x = 0 \end{cases}$`),
      fields: [
        { kind: 'interval', label: L.cont, want: I('(-inf,0) U (0,inf)') },
        { kind: 'limit', label: tx(r`$\lim_{x \to 0^-} f(x)$:`, r`$\lim_{x \to 0^-} f(x)$:`), want: -Infinity, wantTex: '-\\infty' },
        { kind: 'limit', label: tx(r`$\lim_{x \to 0^+} f(x)$:`, r`$\lim_{x \to 0^+} f(x)$:`), want: Infinity, wantTex: '+\\infty' },
      ],
      steps: [
        tx(r`Para $x \neq 0$, $f$ es suma y cociente de funciones continuas ($|x-2|$ es continua) con denominador $x \neq 0$: **continua en $\mathbb{R}\setminus\{0\}$**. El $x = 2$ no da problemas (el valor absoluto es continuo, solo hace un "pico").`, r`Per a $x \neq 0$, $f$ és suma i quocient de funcions contínues ($|x-2|$ és contínua) amb denominador $x \neq 0$: **contínua a $\mathbb{R}\setminus\{0\}$**. El $x = 2$ no dona problemes (el valor absolut és continu, només fa un "pic").`),
        tx(r`Cerca de $x = 0$ tenemos $x - 2 < 0$, así que $|x - 2| = 2 - x$ y $$f(x) = x + \frac{2 - x}{x} \quad (x \text{ cerca de } 0).$$`, r`A prop de $x = 0$ tenim $x - 2 < 0$, així que $|x - 2| = 2 - x$ i $$f(x) = x + \frac{2 - x}{x} \quad (x \text{ a prop de } 0).$$`),
        tx(r`$$\lim_{x \to 0^-} f(x) = 0 + \frac{2}{0^-} = -\infty, \qquad \lim_{x \to 0^+} f(x) = 0 + \frac{2}{0^+} = +\infty.$$`, r`$$\lim_{x \to 0^-} f(x) = 0 + \frac{2}{0^-} = -\infty, \qquad \lim_{x \to 0^+} f(x) = 0 + \frac{2}{0^+} = +\infty.$$`),
        S(tx(r`Aunque $f(0) = 1$ está definido, los laterales son infinitos: **discontinuidad de salto infinito (no evitable) en $x = 0$**. $f$ es continua en $\mathbb{R} \setminus \{0\}$.`, r`Tot i que $f(0) = 1$ està definit, els laterals són infinits: **discontinuïtat de salt infinit (no evitable) a $x = 0$**. $f$ és contínua a $\mathbb{R} \setminus \{0\}$.`),
          <Plot xr={[-5, 6]} yr={[-10, 10]} fns={[{ f: f5c, label: 'y = x + |x−2|/x' }]} vlines={[{ x: 0 }]} points={[{ x: 0, y: 1, label: 'f(0) = 1' }, { x: 2, y: 2, label: '(2, 2)', color: 'var(--c3)' }]} />),
      ],
    },
    {
      id: 'd', statement: tx(r`$f(x) = \begin{cases} x \sin\left(\frac{1}{x}\right) & \text{si } x \neq 0 \\ 0 & \text{si } x = 0 \end{cases}$`, r`$f(x) = \begin{cases} x \sin\left(\frac{1}{x}\right) & \text{si } x \neq 0 \\ 0 & \text{si } x = 0 \end{cases}$`),
      fields: [{ kind: 'interval', label: L.cont, want: I('R') }],
      steps: [
        tx(r`Para $x \neq 0$ es producto y composición de funciones continuas: **continua**. Falta $x = 0$: ¿es $\lim_{x \to 0} x\sin\frac1x = f(0) = 0$?`, r`Per a $x \neq 0$ és producte i composició de funcions contínues: **contínua**. Falta $x = 0$: és $\lim_{x \to 0} x\sin\frac1x = f(0) = 0$?`),
        tx(r`$\sin\frac1x$ **no tiene límite** en $0$ (oscila entre $-1$ y $1$), pero está **acotada**: $$\left|x \sin\tfrac{1}{x}\right| \leq |x| \cdot 1 = |x|.$$`, r`$\sin\frac1x$ **no té límit** a $0$ (oscil·la entre $-1$ i $1$), però està **fitada**: $$\left|x \sin\tfrac{1}{x}\right| \leq |x| \cdot 1 = |x|.$$`),
        tx(r`Por el **criterio del sándwich**: $-|x| \leq x\sin\frac1x \leq |x|$ y $\pm|x| \to 0$, luego $\lim_{x \to 0} x\sin\frac1x = 0$ ("cero por acotada es cero").`, r`Pel **criteri del sandvitx**: $-|x| \leq x\sin\frac1x \leq |x|$ i $\pm|x| \to 0$, per tant $\lim_{x \to 0} x\sin\frac1x = 0$ ("zero per fitada és zero").`),
        S(tx(r`El límite coincide con $f(0) = 0$: **$f$ es continua en todo $\mathbb{R}$.**`, r`El límit coincideix amb $f(0) = 0$: **$f$ és contínua a tot $\mathbb{R}$.**`),
          <Plot xr={[-0.5, 0.5]} yr={[-0.5, 0.5]} fns={[{ f: f5d, label: 'y = x sin(1/x)' }, { f: (x) => Math.abs(x), dash: true, color: 'var(--muted)', label: 'y = |x|' }, { f: (x) => -Math.abs(x), dash: true, color: 'var(--muted)', label: 'y = −|x|' }]} points={[{ x: 0, y: 0 }]} />),
      ],
    },
  ],
};

export const ex6: Exercise = {
  n: 6, block: 2,
  title: tx('Parámetro para la continuidad (I)', 'Paràmetre per a la continuïtat (I)'),
  intro: tx(r`Determina el valor de $a$ para que la siguiente función sea continua en $x = 1$: $$f(x) = \begin{cases} ax^2 + 3x - 5 & \text{si } x < 1 \\ -2x + 7 & \text{si } x \geq 1 \end{cases}$$`, r`Determina el valor de $a$ per a que la següent funció sigui contínua a $x = 1$: $$f(x) = \begin{cases} ax^2 + 3x - 5 & \text{si } x < 1 \\ -2x + 7 & \text{si } x \geq 1 \end{cases}$$`),
  gens: ['contParam'],
  parts: [
    {
      id: '', statement: tx('', ''),
      fields: [{ kind: 'number', label: tx('Valor de $a$:', 'Valor de $a$:'), prefixTex: 'a =', want: 7, wantTex: '7' }],
      steps: [
        tx(r`$f$ es continua en $x = 1$ si $\lim_{x\to1^-} f(x) = \lim_{x\to1^+} f(x) = f(1)$.`, r`$f$ és contínua a $x = 1$ si $\lim_{x\to1^-} f(x) = \lim_{x\to1^+} f(x) = f(1)$.`),
        tx(r`$$\lim_{x \to 1^-} (ax^2 + 3x - 5) = a - 2, \qquad \lim_{x \to 1^+} (-2x + 7) = 5 = f(1).$$`, r`$$\lim_{x \to 1^-} (ax^2 + 3x - 5) = a - 2, \qquad \lim_{x \to 1^+} (-2x + 7) = 5 = f(1).$$`),
        S(tx(r`$$a - 2 = 5 \iff \boxed{a = 7}$$`, r`$$a - 2 = 5 \iff \boxed{a = 7}$$`),
          <Plot xr={[-2, 4]} yr={[-8, 10]} fns={[{ f: (x) => 7 * x * x + 3 * x - 5, domain: [-10, 1], label: 'y = 7x² + 3x − 5' }, { f: (x) => -2 * x + 7, domain: [1, 10], label: 'y = −2x + 7' }]} points={[{ x: 1, y: 5, label: '(1, 5)', color: 'var(--c3)' }]} />),
      ],
    },
  ],
};

export const ex7: Exercise = {
  n: 7, block: 2,
  title: tx('Parámetro para la continuidad (II)', 'Paràmetre per a la continuïtat (II)'),
  intro: tx(r`Encuentra el valor de $a$ para el cual la función $$f(x) = \begin{cases} a + x^2, & x \leq 0, \\ \log(x + e), & x > 0, \end{cases}$$ es una función continua.`, r`Trobeu el valor de $a$ pel qual la funció $$f(x) = \begin{cases} a + x^2, & x \leq 0, \\ \log(x + e), & x > 0, \end{cases}$$ és una funció contínua.`),
  gens: ['contParam'],
  parts: [
    {
      id: '', statement: tx('', ''),
      fields: [{ kind: 'number', label: tx('Valor de $a$:', 'Valor de $a$:'), prefixTex: 'a =', want: 1, wantTex: '1' }],
      steps: [
        tx(r`Aquí $\log$ es el logaritmo **neperiano** ($\ln$), como es habitual en cálculo. En cada trozo $f$ es continua ($x + e > 0$ si $x > 0$). Solo hay que mirar $x = 0$.`, r`Aquí $\log$ és el logaritme **neperià** ($\ln$), com és habitual en càlcul. A cada tros $f$ és contínua ($x + e > 0$ si $x > 0$). Només cal mirar $x = 0$.`),
        tx(r`$$f(0) = \lim_{x \to 0^-}(a + x^2) = a, \qquad \lim_{x \to 0^+} \ln(x + e) = \ln e = 1.$$`, r`$$f(0) = \lim_{x \to 0^-}(a + x^2) = a, \qquad \lim_{x \to 0^+} \ln(x + e) = \ln e = 1.$$`),
        S(tx(r`Continua $\iff \boxed{a = 1}$`, r`Contínua $\iff \boxed{a = 1}$`),
          <Plot xr={[-2.5, 4]} yr={[-0.5, 4]} fns={[{ f: (x) => 1 + x * x, domain: [-10, 0], label: 'y = 1 + x²' }, { f: (x) => Math.log(x + Math.E), domain: [0, 10], label: 'y = ln(x + e)' }]} points={[{ x: 0, y: 1, label: '(0, 1)', color: 'var(--c3)' }]} />),
      ],
    },
  ],
};

const a8 = 21 / 10, b8 = 46 / 5, c8 = 21 / 5;
export const ex8: Exercise = {
  n: 8, block: 2,
  title: tx('Tres parámetros', 'Tres paràmetres'),
  intro: tx(r`¿Para qué valores de $a, b, c$ es continua la función $$f(x) = \begin{cases} -\frac{1}{2}x + \frac{2}{5} & \text{si } x \leq -1, \\ ax + 3, & \text{si } -1 < x \leq 2, \\ -x + b & \text{si } 2 < x \leq 5, \\ c & \text{si } x > 5\,? \end{cases}$$`, r`Per a quins valors de $a, b, c$ és contínua la funció $$f(x) = \begin{cases} -\frac{1}{2}x + \frac{2}{5} & \text{si } x \leq -1, \\ ax + 3, & \text{si } -1 < x \leq 2, \\ -x + b & \text{si } 2 < x \leq 5, \\ c & \text{si } x > 5\,? \end{cases}$$`),
  gens: ['contParam'],
  parts: [
    {
      id: '', statement: tx('', ''),
      fields: [
        { kind: 'number', label: tx('Valor de $a$:', 'Valor de $a$:'), prefixTex: 'a =', want: a8, wantTex: '\\frac{21}{10}' },
        { kind: 'number', label: tx('Valor de $b$:', 'Valor de $b$:'), prefixTex: 'b =', want: b8, wantTex: '\\frac{46}{5}' },
        { kind: 'number', label: tx('Valor de $c$:', 'Valor de $c$:'), prefixTex: 'c =', want: c8, wantTex: '\\frac{21}{5}' },
      ],
      steps: [
        tx(r`Cada trozo es un polinomio (continuo). Hay que imponer continuidad en los **tres puntos de unión** $x = -1$, $x = 2$ y $x = 5$, de izquierda a derecha (cada uno nos da un parámetro).`, r`Cada tros és un polinomi (continu). Cal imposar continuïtat als **tres punts d’unió** $x = -1$, $x = 2$ i $x = 5$, d’esquerra a dreta (cadascun ens dona un paràmetre).`),
        tx(r`**En $x = -1$:** $\ f(-1) = \frac12 + \frac25 = \frac{9}{10}$ y $\lim_{x \to -1^+} (ax + 3) = 3 - a$. $$3 - a = \frac{9}{10} \iff a = \frac{21}{10}$$`, r`**A $x = -1$:** $\ f(-1) = \frac12 + \frac25 = \frac{9}{10}$ i $\lim_{x \to -1^+} (ax + 3) = 3 - a$. $$3 - a = \frac{9}{10} \iff a = \frac{21}{10}$$`),
        tx(r`**En $x = 2$:** $\ f(2) = 2a + 3 = \frac{21}{5} + 3 = \frac{36}{5}$ y $\lim_{x \to 2^+} (-x + b) = b - 2$. $$b - 2 = \frac{36}{5} \iff b = \frac{46}{5}$$`, r`**A $x = 2$:** $\ f(2) = 2a + 3 = \frac{21}{5} + 3 = \frac{36}{5}$ i $\lim_{x \to 2^+} (-x + b) = b - 2$. $$b - 2 = \frac{36}{5} \iff b = \frac{46}{5}$$`),
        tx(r`**En $x = 5$:** $\ f(5) = -5 + b = \frac{21}{5}$ y $\lim_{x \to 5^+} c = c$. $$c = \frac{21}{5}$$`, r`**A $x = 5$:** $\ f(5) = -5 + b = \frac{21}{5}$ i $\lim_{x \to 5^+} c = c$. $$c = \frac{21}{5}$$`),
        S(tx(r`**Solución:** $a = \frac{21}{10}$, $b = \frac{46}{5}$, $c = \frac{21}{5}$.`, r`**Solució:** $a = \frac{21}{10}$, $b = \frac{46}{5}$, $c = \frac{21}{5}$.`),
          <Plot xr={[-4, 8]} yr={[-1, 9]} fns={[
            { f: (x) => -x / 2 + 2 / 5, domain: [-20, -1], label: 'y = −x/2 + 2/5' },
            { f: (x) => a8 * x + 3, domain: [-1, 2], label: 'y = 21x/10 + 3' },
            { f: (x) => -x + b8, domain: [2, 5], label: 'y = −x + 46/5' },
            { f: () => c8, domain: [5, 20], label: 'y = 21/5' },
          ]} points={[{ x: -1, y: 0.9, color: 'var(--c3)' }, { x: 2, y: 7.2, color: 'var(--c3)' }, { x: 5, y: 4.2, color: 'var(--c3)' }]} />),
      ],
    },
  ],
};
