import { createWorker, PSM } from "tesseract.js";

interface Result {
    text: string;
    confidence: number;
}

export const tesseractTextWorker = async (path: string): Promise<Result> => {
    const worker = await createWorker("spa");

    try {
        await worker.setParameters({
            tessedit_pageseg_mode: PSM.AUTO,
            preserve_interword_spaces: "1",
        });

        const result = await worker.recognize(path);

        return {
            text: result.data.text,
            confidence: result.data.confidence,
        };
    } finally {
        await worker.terminate();
    }
};