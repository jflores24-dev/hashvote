import { OcrResponse } from "../types/ocr.types";

const DEMO_MODE = true;

const DEMO_RESPONSE: OcrResponse = {
  success: true,
  data: {
    id: Date.now(),
    success: true,
    seccion: "1567",
    casilla: "BÁSICA 02",
    municipio: "JUAREZ",
    pan: 94,
    pri: 33,
    prd: 4,
    verde: 6,
    morena: 91,
    movimientoCiudadano: 23,
    noRegistrados: 32,
    nulos: 7,
    total: 290,
  },
};

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function uploadImageForOCR(uri: string): Promise<OcrResponse> {
  if (DEMO_MODE) {
    console.log("Subiendo imagen demo:", uri);

    await wait(1200);

    return {
      ...DEMO_RESPONSE,
      data: {
        ...DEMO_RESPONSE.data,
        id: Date.now(),
      },
    };
  }

  throw new Error("Modo real desactivado para demo");
}