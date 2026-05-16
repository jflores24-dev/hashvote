export interface PartyResult {
  party: string;
  votes: number;
}

export interface ParsedActa {
  seccion: string | null;
  casilla: string | null;
  municipio: string | null;
  result: PartyResult[];
  votosNulos: number | null;
  total: number | null;
}

export interface OcrResponse {
  success: boolean;
  confidence: number;
  rawText: string;
  data: ParsedActa;
}