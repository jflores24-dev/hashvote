import sharp from "sharp";
import path from "path";
import fs from "fs/promises";

interface CropRegion {
    left: number;
    top: number;
    width: number;
    height: number;
}

const ensureDir = async (dir: string) => {
    await fs.mkdir(dir, { recursive: true });
};

export const cropImageRegion = async (
    imagePath: string,
    region: CropRegion,
    regionName: string
): Promise<string> => {
    const outputDir = path.join(process.cwd(), "src/crops");

    await ensureDir(outputDir);

    const outputPath = path.join(
        outputDir,
        `${regionName}-${Date.now()}.png`
    );

    await sharp(imagePath)
        .extract(region)

        // padding blanco alrededor
        .extend({
            top: 10,
            bottom: 10,
            left: 10,
            right: 10,
            background: {
                r: 255,
                g: 255,
                b: 255,
                alpha: 1,
            },
        })

        .resize({
            width: (region.width + 20) * 8,
            height: (region.height + 20) * 8,
            fit: "fill",
        })

        .grayscale()

        .normalize()

        // MUY suave
        .sharpen()

        .png()
        .toFile(outputPath);

    return outputPath;
};