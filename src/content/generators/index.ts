import { bolzanoGen } from './bolzano';
import { lateralGen, contSetGen, contParamGen } from './continuity';
import { lim00Gen, limInfGen } from './limits';
import { tangentGen } from './tangent';
import type { Generator } from './types';

export const GENERATORS: Generator[] = [
  bolzanoGen,
  lateralGen, contSetGen, contParamGen,
  lim00Gen, limInfGen,
  tangentGen,
];
export const genById = (id: string) => GENERATORS.find((g) => g.id === id);
