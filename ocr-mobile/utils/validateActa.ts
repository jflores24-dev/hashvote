import { ActaRecord } from "../types/ocr.types";

export function validateActa(acta?: ActaRecord): boolean {
  if (!acta) return false;

  const sum =
    acta.pan +
    acta.pri +
    acta.prd +
    acta.verde +
    acta.morena +
    acta.movimientoCiudadano +
    acta.noRegistrados +
    acta.nulos;

  return sum === acta.total;
}