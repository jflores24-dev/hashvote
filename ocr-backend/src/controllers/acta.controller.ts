import { Request, Response } from "express";
import { preProcessImage } from "@/services/image.service";
import { extractTextFromImage } from "@/services/ocr.service";
import { parseActaText } from "@/services/acta-parser.service";

export const processActa = async (request: Request, response: Response) => {
    try {
        const file = request.file;

        if (!file) {
            return response.status(400).json({
                message: "Image is required"
            });
        }

        const processedImage = await preProcessImage(file.path);
        const ocrResult = await extractTextFromImage(processedImage);
        const ParsedActa  = parseActaText(ocrResult.text);

        return response.json({
            success: true,
            confidence: ocrResult.confidence,
            rawText: ocrResult.text,
            data: ParsedActa
        });
    } catch (error) {
        return response.status(500).json({
            success: false,
            message: "Error procesing data"
        });
    }
}