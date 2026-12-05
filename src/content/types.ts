import type { ReactNode } from 'react';
import type { Tx } from '../i18n/lang';
import type { Field } from '../core/AnswerBox';
import type { Step } from '../core/StepReveal';

export type Part = {
  id: string;          // 'a', 'b', ...
  statement: Tx;       // enunciado del apartado
  fields?: Field[];    // respuesta autocorregible (si no hay, es una demostración)
  steps: Step[];       // solución paso a paso
  widget?: ReactNode;  // visual siempre visible
};

export type Exercise = {
  n: number;
  block: number;
  title: Tx;           // título corto para el menú
  intro: Tx;           // enunciado general
  parts: Part[];
  gens: string[];      // ids de generadores relacionados
  widget?: ReactNode;
};

export type Block = { id: number; title: Tx; desc: Tx };

export const BLOCKS: Block[] = [
  { id: 1, title: { es: 'Teorema de Bolzano', ca: 'Teorema de Bolzano' }, desc: { es: 'Demostrar que una ecuación tiene solución buscando un cambio de signo de una función continua.', ca: 'Demostrar que una equació té solució buscant un canvi de signe d’una funció contínua.' } },
  { id: 2, title: { es: 'Límites laterales y continuidad', ca: 'Límits laterals i continuïtat' }, desc: { es: 'Límites laterales, estudio de la continuidad y funciones a trozos con parámetros.', ca: 'Límits laterals, estudi de la continuïtat i funcions a trossos amb paràmetres.' } },
  { id: 3, title: { es: 'Cálculo de límites', ca: 'Càlcul de límits' }, desc: { es: 'Indeterminaciones $\\frac00$, $\\frac\\infty\\infty$, $\\infty-\\infty$ y $1^\\infty$; límites con parámetro.', ca: 'Indeterminacions $\\frac00$, $\\frac\\infty\\infty$, $\\infty-\\infty$ i $1^\\infty$; límits amb paràmetre.' } },
  { id: 4, title: { es: 'Recta tangente', ca: 'Recta tangent' }, desc: { es: 'Derivada como pendiente y ecuación de la recta tangente.', ca: 'Derivada com a pendent i equació de la recta tangent.' } },
];
