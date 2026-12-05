import type { ReactNode } from 'react';
import { Md, Tex } from '../core/Tex';
import { tx, type Tx } from '../i18n/lang';
import { parseIntervals, type Interval } from '../core/parse/intervals';

/** Conjunto a partir de texto (para escribir las soluciones oficiales cómodamente) */
export function I(s: string): Interval[] {
  const r = parseIntervals(s);
  if (!r.ok) throw new Error('Bad interval literal: ' + s);
  return r.set;
}

/** Paso con texto + nodo visual */
export function S(t: Tx, node?: ReactNode): ReactNode {
  return (
    <>
      <Md t={t} />
      {node}
    </>
  );
}

/** Caja destacada con el resultado */
export function Result({ tex, t }: { tex?: string; t?: Tx }) {
  return (
    <div className="result">
      {t && <Md t={t} />}
      {tex && <Tex tex={tex} block />}
    </div>
  );
}

export const L = {
  sol: tx('**Solución:**', '**Solució:**'),
  cont: tx('Conjunto donde $f$ es continua (intervalos):', 'Conjunt on $f$ és contínua (intervals):'),
  limit: tx('Valor del límite (número, inf, -inf o ∄ si no existe):', 'Valor del límit (nombre, inf, -inf o ∄ si no existeix):'),
  left: tx('Límite por la izquierda:', 'Límit per l’esquerra:'),
  right: tx('Límite por la derecha:', 'Límit per la dreta:'),
  line: tx('Ecuación de la recta tangente:', 'Equació de la recta tangent:'),
};

/** \lim_{x \to a^\pm} en LaTeX */
export const limTex = (a: string, side: '' | '-' | '+' = '', v = 'x') => `\\lim_{${v} \\to ${a}${side ? `^{${side}}` : ''}}`;
