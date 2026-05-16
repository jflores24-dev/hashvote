import { ParsedActa } from '../types/ocr.types';

export function validateActa(acta?: ParsedActa): boolean {
  if (!acta) return false;

  if (acta.total === null || acta.total === undefined) {
    return false;
  }

  const votosPartidos = acta.result.reduce((sum, party) => {
    return sum + party.votes;
  }, 0);

  const votosNulos = acta.votosNulos ?? 0;

  return votosPartidos + votosNulos === acta.total;
}