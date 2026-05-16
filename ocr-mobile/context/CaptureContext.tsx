import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

import { CapturedImage, CaptureStatus } from "../types/capture.types";
import { ActaRecord } from "../types/ocr.types";
import { uploadImageForOCR } from "../services/ocr.service";
import { validateActa } from "../utils/validateActa";

interface CaptureContextType {
  images: CapturedImage[];
  addImage: (image: CapturedImage) => void;
  updateImage: (
    id: string,
    status: CaptureStatus,
    ocrResult?: ActaRecord,
    errorMessage?: string
  ) => void;
  removeImage: (id: string) => void;
  retryUpload: (id: string, uri: string) => Promise<void>;
}

const CaptureContext = createContext<CaptureContextType | null>(null);

export function CaptureProvider({ children }: { children: React.ReactNode }) {
  const [images, setImages] = useState<CapturedImage[]>([]);

  const addImage = useCallback((image: CapturedImage) => {
    setImages((prev) => [image, ...prev]);
  }, []);

  const updateImage = useCallback(
    (
      id: string,
      status: CaptureStatus,
      ocrResult?: ActaRecord,
      errorMessage?: string
    ) => {
      const isValid =
        status === "success" && ocrResult
          ? validateActa(ocrResult)
          : undefined;

      setImages((prev) =>
        prev.map((img) =>
          img.id === id
            ? {
                ...img,
                status,
                ocrResult,
                errorMessage,
                isValid,
              }
            : img
        )
      );
    },
    []
  );

  const removeImage = useCallback((id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  }, []);

  const retryUpload = useCallback(
    async (id: string, uri: string) => {
      updateImage(id, "uploading");

      try {
        const response = await uploadImageForOCR(uri);

        updateImage(id, "success", response.data);
      } catch (error) {
        updateImage(
          id,
          "error",
          undefined,
          error instanceof Error
            ? error.message
            : "Error al reintentar el procesamiento del acta"
        );
      }
    },
    [updateImage]
  );

  return (
    <CaptureContext.Provider
      value={{
        images,
        addImage,
        updateImage,
        removeImage,
        retryUpload,
      }}
    >
      {children}
    </CaptureContext.Provider>
  );
}

export function useCaptureContext() {
  const ctx = useContext(CaptureContext);

  if (!ctx) {
    throw new Error('useCaptureContext debe usarse dentro de CaptureProvider');
  }

  return ctx;
}