import sharp from "sharp";
import path from "path";
import fs from "fs/promises";

export const preProcessImage = async (imagePath: string): Promise<string> => {
  const outputDir = path.join(process.cwd(), "src/preprocessed");

  await fs.mkdir(outputDir, { recursive: true });

  const outputPath = path.join(outputDir, `processed-${Date.now()}.png`);

  await sharp(imagePath)
    .rotate() // IMPORTANTE: respeta la orientación EXIF de iPhone/Expo
    .resize({
      width: 1600,
      withoutEnlargement: true,
    })
    .grayscale()
    .normalize()
    .sharpen()
    .png()
    .toFile(outputPath);

  return outputPath;
};