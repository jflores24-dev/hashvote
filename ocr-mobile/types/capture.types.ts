import { ActaRecord } from "./ocr.types";

export type CaptureStatus =
  | "idle"
  | "capturing"
  | "uploading"
  | "success"
  | "error";

export interface CapturedImage {
  id: string;
  uri: string;
  timestamp: number;
  status: CaptureStatus;
  errorMessage?: string;
  ocrResult?: ActaRecord;
  isValid?: boolean;
}