import type { Operator } from './types';

// TODO: replace with real Tnufa complaints email before release
const TNUFA_SHOMRON: Operator = {
  id: 'tnufa-shomron',
  name: 'תנופה',
  region: 'שומרון',
  complaintEmail: 'REPLACE_WITH_REAL_EMAIL',
};

export const OPERATORS: ReadonlyArray<Operator> = [TNUFA_SHOMRON];

export const DEFAULT_OPERATOR_ID = TNUFA_SHOMRON.id;

export function getOperator(id: string): Operator | undefined {
  return OPERATORS.find((op) => op.id === id);
}
