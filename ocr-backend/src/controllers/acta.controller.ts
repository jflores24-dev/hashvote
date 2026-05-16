import { Request, Response } from "express";

import { preProcessImage } from "../services/image.service";
import { tesseractTextWorker } from "../services/ocr.service";
import { parseActaText } from "../services/acta-parser.service";
import { saveRecord, getRecords } from "../services/record.service";

interface DatabaseRecordDto {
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
}

interface ParsedActaDto {
  seccion: string;
  casilla: string;
  municipio: string;
  results: {
    party: string;
    votes: number;
  }[];
  noRegistrados: number;
  votosNulos: number;
  total: number;
}

const getVotesByParty = (
  results: { party: string; votes: number }[],
  party: string
): number => {
  return results.find((result) => result.party === party)?.votes ?? 0;
};

const sumVotes = (parsedActa: ParsedActaDto): number => {
  const partyVotes = parsedActa.results.reduce((sum, item) => {
    return sum + item.votes;
  }, 0);

  return partyVotes + parsedActa.noRegistrados + parsedActa.votosNulos;
};

const looksLikeActa = (parsedActa: ParsedActaDto, rawText: string): boolean => {
  const votesSum = sumVotes(parsedActa);

  const hasAnyLocationData =
    parsedActa.seccion.trim().length > 0 ||
    parsedActa.casilla.trim().length > 0 ||
    parsedActa.municipio.trim().length > 0;

  const hasAnyPartyVotes = parsedActa.results.some(
    (result) => result.votes > 0
  );

  const hasSpecialVotes =
    parsedActa.noRegistrados > 0 || parsedActa.votosNulos > 0;

  const hasTotal = parsedActa.total > 0;

  const normalizedRawText = rawText.toUpperCase();

  const hasActaKeywords =
    normalizedRawText.includes("PAN") ||
    normalizedRawText.includes("PRI") ||
    normalizedRawText.includes("PRD") ||
    normalizedRawText.includes("VERDE") ||
    normalizedRawText.includes("MORENA") ||
    normalizedRawText.includes("MOVIMIENTO") ||
    normalizedRawText.includes("CIUDADANO") ||
    normalizedRawText.includes("TOTAL") ||
    normalizedRawText.includes("CASILLA") ||
    normalizedRawText.includes("SECCION") ||
    normalizedRawText.includes("MUNICIPIO") ||
    normalizedRawText.includes("NULOS");

  const extractedSomething =
    hasAnyLocationData ||
    hasAnyPartyVotes ||
    hasSpecialVotes ||
    hasTotal ||
    votesSum > 0;

  return extractedSomething || hasActaKeywords;
};

export const getAllRecords = async (req: Request, res: Response) => {
  try {
    const data = await getRecords();

    return res.status(200).json(data);
  } catch (error) {
    console.error("ERROR GETTING RECORDS:", error);

    return res.status(500).json({
      success: false,
      message: "Error getting records",
      error,
    });
  }
};

export const processActa = async (req: Request, res: Response) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    const processedImagePath = await preProcessImage(file.path);
    const ocr = await tesseractTextWorker(processedImagePath);

    const parsedActa = parseActaText(ocr.text);

    if (!looksLikeActa(parsedActa, ocr.text)) {
      return res.status(422).json({
        success: false,
        message:
          "La imagen no parece ser un acta válida o el OCR no pudo extraer datos.",
      });
    }

    const objectToDatabase: DatabaseRecordDto = {
      success: true,
      seccion: parsedActa.seccion,
      casilla: parsedActa.casilla,
      municipio: parsedActa.municipio,
      pan: getVotesByParty(parsedActa.results, "PAN"),
      pri: getVotesByParty(parsedActa.results, "PRI"),
      prd: getVotesByParty(parsedActa.results, "PRD"),
      verde: getVotesByParty(parsedActa.results, "VERDE"),
      morena: getVotesByParty(parsedActa.results, "MORENA"),
      movimientoCiudadano: getVotesByParty(
        parsedActa.results,
        "MOVIMIENTO CIUDADANO"
      ),
      noRegistrados: parsedActa.noRegistrados,
      nulos: parsedActa.votosNulos,
      total: parsedActa.total,
    };

    const savedRecord = await saveRecord(objectToDatabase);

    return res.status(201).json({
      success: true,
      data: savedRecord,
    });
  } catch (error) {
    console.error("ERROR PROCESSING ACTA:", error);

    return res.status(500).json({
      success: false,
      message: "Error processing acta",
      error,
    });
  }
};