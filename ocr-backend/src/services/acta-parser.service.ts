interface PartyResult {
    party: string;
    votes: number;
}

interface ParsedActa {
    seccion: string | null;
    casilla: string | null;
    municipio: string | null;
    results: PartyResult[];
    noRegistrados: number | null;
    votosNulos: number | null;
    total: number | null;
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

const extractTextValue = (
    text: string,
    regex: RegExp
): string | null => {
    const match = text.match(regex);

    return match?.[1]?.trim() ?? null;
};

const extractNumberValue = (
    text: string,
    regex: RegExp
): number | null => {
    const value = extractTextValue(text, regex);

    if (!value) return null;

    const digits = value.replace(/\D/g, "");

    return digits ? Number(digits) : null;
};

const extractPartyVotes = (
    text: string,
    party: string
): PartyResult | null => {
    const regex = new RegExp(`^${party}\\s+(\\d+)`, "im");
    const votes = extractNumberValue(text, regex);

    if (votes === null) return null;

    return {
        party,
        votes,
    };
};

export const parseActaText = (text: string): ParsedActa => {
    const normalized = normalizeText(text);

    const parties = [
        "MORENA",
        "PAN",
        "PRI",
        "MC",
        "PRD",
        "PVEM",
        "PT",
    ];

    const results = parties
        .map((party) => extractPartyVotes(normalized, party))
        .filter((result): result is PartyResult => result !== null);

    return {
        seccion: extractTextValue(normalized, /SECCION\s+(\d+)/i),
        casilla: extractTextValue(normalized, /CASILLA\s+([A-Z0-9]+)/i),
        municipio: extractTextValue(normalized, /MUNICIPIO\s+([A-Z\s]+)/i),
        results,
        noRegistrados: extractNumberValue(
            normalized,
            /CANDIDATOS\/AS\s+NO\s+REGISTRADOS\/AS\s+(\d+)/i
        ),
        votosNulos: extractNumberValue(
            normalized,
            /VOTOS\s+NULOS\s+(\d+)/i
        ),
        total: extractNumberValue(
            normalized,
            /TOTAL\s+(\d+)/i
        ),
        rawText: text,
    };
};