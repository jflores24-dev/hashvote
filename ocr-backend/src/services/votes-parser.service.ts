// src/services/votes-parser.service.ts

const PARTY_ORDER = [
    "PAN",
    "PRI",
    "PRD",
    "PVEM",
    "PT",
    "MC",
    "MORENA",
    "PUEBLO",
    "PAN-PRI-PRD",
    "PAN-PRI",
    "PAN-PRD",
    "PRI-PRD",
    "PT-MORENA",
    "NO_REGISTRADOS",
    "NULOS",
    "TOTAL",
];

interface VoteResult {
    party: string;
    votes: number;
}

export const parseVotesText = (
    text: string
): VoteResult[] => {
    const numbers = text
        .split("\n")
        .map(line => line.trim())
        .filter(line => line.length > 0)
        .map(line => {
            const digits = line.replace(/\D/g, "");

            return digits.length > 0
                ? Number(digits)
                : null;
        })
        .filter((value): value is number => value !== null);

    return PARTY_ORDER.map((party, index) => ({
        party,
        votes: numbers[index] ?? 0,
    }));
};