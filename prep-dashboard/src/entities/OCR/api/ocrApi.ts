import api  from "@/shared/api/axios.config";
import type { OcrResult } from "../model/types";

export const ocrApi = {
  getResults: async (): Promise<OcrResult[]> => {
    const { data } = await api.get("/api/actas/records");
    return data;
  },
};