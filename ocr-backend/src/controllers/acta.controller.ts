import { Request, Response } from "express";

import { preProcessImage } from "../services/image.service";
import { tesseractTextWorker } from "../services/ocr.service";
import { parseActaText } from "../services/acta-parser.service";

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

        return res.json({
            success: true,
            files: {
                original: file.path,
                processed: processedImagePath,
            },
            ocr: {
                confidence: ocr.confidence,
                rawText: ocr.text,
            },
            data: parsedActa,
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Error processing acta",
        });
    }
};