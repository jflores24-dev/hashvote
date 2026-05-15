import { createWorker } from "tesseract.js";

interface Result {
    text: string;
    confidence: number;
}

export const extractTextFromImage = async (path: string): Promise<Result> => {
    const worker = await createWorker("spa");

    try {
        const result = await worker.recognize(path);

        return {
            text: result.data.text,
            confidence: result.data.confidence
        };
    } finally {
        await worker.terminate();
    }
}