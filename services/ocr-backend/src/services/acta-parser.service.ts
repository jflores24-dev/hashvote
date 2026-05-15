interface PartyResult {
    party: string;
    votes: number;
}

interface ParsedActa {
    seccion: string | null;
    casilla: string | null;
    municipio: string | null;
    result: PartyResult[];
    votosNulos: number | null;
    total: number | null;
}

const extractTextValue = (text: string, regex: RegExp): string | null => {
    const match = text.match(regex);
    return match?.[1].trim() ?? null;
}

const extractNumberValue = (text: string, regex: RegExp): number | null => {
    const value = extractTextValue(text, regex);
    return value ? Number(value) : null;
}

const parsePartyResults = (text: string): PartyResult[] => {
    const parties = ["MORENA", "PAN", "PRI", "MC", "PT", "PRD"];

    return parties.map((party) => {
        const regex = new RegExp(`${party}\\s+(\\d+)`, "i");
        const votes = extractNumberValue(text, regex);

        if (votes === null) return null;

        return {
            party,
            votes,
        };
    })
    .filter((result): result is PartyResult => result !== null);
}

export const parseActaText = (text: string): ParsedActa => {
    return {
        seccion: extractTextValue(text, /SECCI[OÓ]N\s+(\d+)/i),
        casilla: extractTextValue(text, /CASILLA\s+([A-Z0-9]+)/i),
        municipio: extractTextValue(text, /MUNICIPIO\s+([A-ZÁÉÍÓÚÑ\s]+)/i),
        result: parsePartyResults(text),
        votosNulos: extractNumberValue(text, /VOTOS\s+NULOS\s+(\d+)/i),
        total: extractNumberValue(text, /TOTAL\s+(\d+)/i)
    };
}