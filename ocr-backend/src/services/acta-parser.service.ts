interface PartyResult {
  party: string;
  votes: number;
}

export interface ParsedActa {
  seccion: string;
  casilla: string;
  municipio: string;
  results: PartyResult[];
  noRegistrados: number;
  votosNulos: number;
  total: number;
  rawText: string;
}

const normalizeText = (text: string): string => {
  return text
    .replace(/\r/g, "")
    .replace(/[ÁÀ]/g, "A")
    .replace(/[ÉÈ]/g, "E")
    .replace(/[ÍÌ]/g, "I")
    .replace(/[ÓÒ]/g, "O")
    .replace(/[ÚÙ]/g, "U")
    .toUpperCase();
};

const extractTextValue = (text: string, regex: RegExp): string => {
  const match = text.match(regex);

  if (!match) return "";

  return match[1].trim();
};

const extractNumberValue = (text: string, regex: RegExp): number => {
  const value = extractTextValue(text, regex);

  if (!value) return 0;

  const digits = value.replace(/\D/g, "");

  return digits ? Number(digits) : 0;
};

const extractPartyVotes = (text: string, party: string): PartyResult => {
  const escapedParty = party.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`^${escapedParty}\\s+(\\d+)`, "im");

  const votes = extractNumberValue(text, regex);

  return {
    party,
    votes,
  };
};

export const parseActaText = (text: string): ParsedActa => {
  const normalized = normalizeText(text);

  const parties = [
    "PAN",
    "PRI",
    "PRD",
    "VERDE",
    "MORENA",
    "MOVIMIENTO CIUDADANO",
  ];

  const results = parties.map((party) => extractPartyVotes(normalized, party));

  return {
    seccion: extractTextValue(normalized, /SECCION\s+(\d+)/i),
    casilla: extractTextValue(normalized, /CASILLA\s+([A-Z0-9]+)/i),
    municipio: extractTextValue(normalized, /MUNICIPIO\s+([A-Z]+)/i),
    results,
    noRegistrados: extractNumberValue(
      normalized,
      /CANDIDATOS\/AS\s+NO\s+REGISTRADOS\/AS\s+(\d+)/i,
    ),
    votosNulos: extractNumberValue(normalized, /VOTOS\s+NULOS\s+(\d+)/i),
    total: extractNumberValue(normalized, /TOTAL\s+(\d+)/i),
    rawText: text,
  };
};
