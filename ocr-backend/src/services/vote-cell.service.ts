import { cropImageRegion } from "./crop.service";
import { tesseractSingleDigitWorker } from "./ocr.service";
import { ACTA_REGIONS, VOTE_ROWS } from "../config/acta-regions";

const normalizeVotes = (
    digits: string,
    party: string
): number => {
    const raw = digits.replace(/\D/g, "");

    if (!raw) return 0;

    // TOTAL puede ser 3 dígitos reales
    if (party === "TOTAL") {
        return Number(raw.slice(-3));
    }

    // normalmente los partidos tienen menos de 100 votos
    return Number(raw.slice(-2));
};

const cleanDigit = (text: string): string => {
    const digits = text.replace(/\D/g, "");

    if (!digits) return "0";

    return digits.charAt(0);
};

export const extractVoteCells = async (imagePath: string) => {
    const results = [];

    for (let rowIndex = 0; rowIndex < VOTE_ROWS.length; rowIndex++) {
        const rowTop =
            ACTA_REGIONS.rows.top +
            rowIndex * ACTA_REGIONS.rows.rowHeight;

        const digitResults = [];

        for (
            let digitIndex = 0;
            digitIndex < ACTA_REGIONS.digits.columns.length;
            digitIndex++
        ) {
            const digitLeft =
                ACTA_REGIONS.digits.columns[digitIndex];

            const digitRegion = {
                left: digitLeft,
                top: rowTop + 2,
                width: ACTA_REGIONS.digits.width,
                height: ACTA_REGIONS.digits.height,
            };

            const cropPath = await cropImageRegion(
                imagePath,
                digitRegion,
                `vote-digit-${rowIndex}-${VOTE_ROWS[rowIndex]}-${digitIndex}`
            );

            const ocr =
                await tesseractSingleDigitWorker(cropPath);

            digitResults.push({
                digitIndex,
                digit: cleanDigit(ocr.text),
                rawText: ocr.text,
                confidence: ocr.confidence,
                cropPath,
                region: digitRegion,
            });
        }

        const rawNumber = digitResults
            .map((d) => d.digit)
            .join("");

        const votes = normalizeVotes(
            rawNumber,
            VOTE_ROWS[rowIndex]
        );

        results.push({
            index: rowIndex,
            party: VOTE_ROWS[rowIndex],
            votes,
            rawNumber,
            digits: digitResults,
        });
    }

    return results;
};