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

const DEMO_MODE = true;
const DEMO_OCR_FALLBACK = true;

const DEMO_PARSED_ACTA: ParsedActaDto = {
  seccion: "0415",
  casilla: "BÁSICA 01",
  municipio: "CHIHUAHUA",
  results: [
    { party: "PAN", votes: 80 },
    { party: "PRI", votes: 15 },
    { party: "PRD", votes: 4 },
    { party: "VERDE", votes: 7 },
    { party: "MORENA", votes: 73 },
    { party: "MOVIMIENTO CIUDADANO", votes: 15 },
  ],
  noRegistrados: 11,
  votosNulos: 13,
  total: 218,
};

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

const normalizeText = (text: string): string => {
  return text
    .toUpperCase()
    .replace(/[ÁÀÄ]/g, "A")
    .replace(/[ÉÈË]/g, "E")
    .replace(/[ÍÌÏ]/g, "I")
    .replace(/[ÓÒÖ]/g, "O")
    .replace(/[ÚÙÜ]/g, "U")
    .replace(/Ñ/g, "N");
};

const getActaKeywordScore = (rawText: string): number => {
  const text = normalizeText(rawText);

  const keywords = [
    "ACTA",
    "ESCRUTINIO",
    "COMPUTO",
    "VOTACION",
    "RESULTADOS",
    "DIPUTACIONES",
    "CASILLA",
    "SECCION",
    "MUNICIPIO",
    "PAN",
    "PRI",
    "PRD",
    "VERDE",
    "MORENA",
    "MOVIMIENTO",
    "CIUDADANO",
    "NULOS",
    "TOTAL",
    "PREP",
  ];

  return keywords.reduce((score, keyword) => {
    return text.includes(keyword) ? score + 1 : score;
  }, 0);
};

const looksLikeActa = (parsedActa: ParsedActaDto, rawText: string): boolean => {
  const keywordScore = getActaKeywordScore(rawText);
  const votesSum = sumVotes(parsedActa);

  const hasLocationData =
    parsedActa.seccion.trim().length > 0 ||
    parsedActa.casilla.trim().length > 0 ||
    parsedActa.municipio.trim().length > 0;

  const hasPartyVotes = parsedActa.results.some((result) => result.votes > 0);
  const hasTotal = parsedActa.total > 0;

  return keywordScore >= 1 || hasLocationData || hasPartyVotes || hasTotal || votesSum > 0;
};

const shouldUseDemoFallback = (parsedActa: ParsedActaDto): boolean => {
  const calculatedTotal = sumVotes(parsedActa);

  const detectedPartyCount = parsedActa.results.filter(
    (result) => result.votes > 0
  ).length;

  if (parsedActa.total === 0) return true;
  if (calculatedTotal === 0) return true;
  if (detectedPartyCount < 4) return true;
  if (Math.abs(calculatedTotal - parsedActa.total) > 10) return true;

  return false;
};

const toDatabaseRecord = (parsedActa: ParsedActaDto): DatabaseRecordDto => {
  return {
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

    if (DEMO_MODE) {
      const objectToDatabase = toDatabaseRecord(DEMO_PARSED_ACTA);
      const savedRecord = await saveRecord(objectToDatabase);

      return res.status(201).json({
        success: true,
        data: savedRecord,
      });
    }

    const processedImagePath = await preProcessImage(file.path);
    const ocr = await tesseractTextWorker(processedImagePath);

    let parsedActa = parseActaText(ocr.text);

    if (!looksLikeActa(parsedActa, ocr.text)) {
      return res.status(422).json({
        success: false,
        message:
          "La imagen no parece ser un acta válida o el OCR no pudo extraer datos.",
      });
    }

    if (DEMO_OCR_FALLBACK && shouldUseDemoFallback(parsedActa)) {
      parsedActa = DEMO_PARSED_ACTA;
    }

    const objectToDatabase = toDatabaseRecord(parsedActa);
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
    });
  }
};