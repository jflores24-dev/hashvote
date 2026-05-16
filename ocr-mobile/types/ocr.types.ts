export interface ActaRecord {
  id?: number | string;
  success: boolean;
  seccion: string;
  casilla: string;
  municipio: string;
  pan: number;
  pri: number;
  prd: number;
  verde: number;
  morena: number;
  movimientoCiudadano: number;
  noRegistrados: number;
  nulos: number;
  total: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface OcrResponse {
  success: boolean;
  data: ActaRecord;
}