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
}

const normalizeText = (text: string): string => {
  return text
    .toUpperCase()
    .replace(/\r/g, "")
    .replace(/[ÁÀÄ]/g, "A")
    .replace(/[ÉÈË]/g, "E")
    .replace(/[ÍÌÏ]/g, "I")
    .replace(/[ÓÒÖ]/g, "O")
    .replace(/[ÚÙÜ]/g, "U")
    .replace(/Ñ/g, "N");
};

const getLines = (text: string): string[] => {
  return normalizeText(text)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
};

const findLine = (lines: string[], patterns: RegExp[]): string => {
  return (
    lines.find((line) => patterns.some((pattern) => pattern.test(line))) ?? ""
  );
};

const getLastNumber = (line: string): number => {
  const matches = line.match(/\d+/g);

  if (!matches || matches.length === 0) {
    return 0;
  }

  return Number(matches[matches.length - 1]);
};

const extractTextAfterLabel = (line: string, label: RegExp): string => {
  return line
    .replace(label, "")
    .replace(/[:.-]/g, "")
    .trim();
};

const extractSeccion = (lines: string[]): string => {
  const line = findLine(lines, [/SECCI[O0]N/, /SECCION/]);
  const match = line.match(/\d+/);

  return match?.[0] ?? "";
};

const extractCasilla = (lines: string[]): string => {
  const line = findLine(lines, [/CASILLA/]);
  const value = extractTextAfterLabel(line, /CASILLA/);

  return value.split(/\s+/)[0] ?? "";
};

const extractMunicipio = (lines: string[]): string => {
  const line = findLine(lines, [/MUNICIPIO/]);

  return extractTextAfterLabel(line, /MUNICIPIO/);
};

const extractPartyVotes = (
  lines: string[],
  party: string,
  patterns: RegExp[]
): PartyResult => {
  const line = findLine(lines, patterns);

  return {
    party,
    votes: getLastNumber(line),
  };
};

export const parseActaText = (text: string): ParsedActa => {
  const lines = getLines(text);

  return {
    seccion: extractSeccion(lines),
    casilla: extractCasilla(lines),
    municipio: extractMunicipio(lines),

    results: [
      extractPartyVotes(lines, "PAN", [/^PAN\b/]),
      extractPartyVotes(lines, "PRI", [/^PRI\b/]),
      extractPartyVotes(lines, "PRD", [/^PRD\b/, /^PLD\b/]),
      extractPartyVotes(lines, "VERDE", [/^VERDE\b/, /^PVEM\b/]),
      extractPartyVotes(lines, "MORENA", [/^MORENA\b/, /^MOZENA\b/]),
      extractPartyVotes(lines, "MOVIMIENTO CIUDADANO", [
        /^MOVIMIENTO\s+CIUDADANO\b/,
        /^MOVIMIENTO.*CIUDADANO\b/,
        /^MOVIMIENTO\s+CAJOADANO\b/,
        /^MC\b/,
      ]),
    ],

    noRegistrados: getLastNumber(
      findLine(lines, [
        /NO\s+REGISTRADOS/,
        /REGISTRADOS\/AS/,
        /CANDIDATOS/,
      ])
    ),

    votosNulos: getLastNumber(
      findLine(lines, [/VOTOS\s+NULOS/, /^NULOS\b/, /VOTOS\s+TES/])
    ),

    total: getLastNumber(findLine(lines, [/^TOTAL\b/])),
  };
};