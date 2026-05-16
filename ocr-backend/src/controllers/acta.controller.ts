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

const getVotesByParty = (
  results: { party: string; votes: number }[],
  party: string,
): number => {
  return results.find((result) => result.party === party)?.votes ?? 0;
};

export const getAllRecords = async (req: Request, res: Response) => {
  try {
    const data = await getRecords();

    return res.status(200).json(data);
  } catch (error) {
    console.error(error);

    return res.status(500).json({ error: error });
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
        "MOVIMIENTO CIUDADANO",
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
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Error processing acta",
    });
  }
};
