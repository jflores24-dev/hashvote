import { useState, useRef, useCallback } from 'react';
import { CameraView } from 'expo-camera';

import { CapturedImage } from '../types/capture.types';
import { uploadImageForOCR } from '../services/ocr.service';
import { useCaptureContext } from '../context/CaptureContext';

export function useCapture() {
  const cameraRef = useRef<CameraView>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  const {
    images,
    addImage,
    updateImage,
    retryUpload,
    removeImage,
  } = useCaptureContext();

  const takePicture = useCallback(async () => {
    if (!cameraRef.current || isCapturing) return;

    setIsCapturing(true);

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.85,
        base64: false,
        skipProcessing: false,
      });

      if (!photo) return;

      const newImage: CapturedImage = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        uri: photo.uri,
        timestamp: Date.now(),
        status: 'uploading',
      };

      addImage(newImage);

      try {
        const response = await uploadImageForOCR(newImage.uri);
        updateImage(newImage.id, 'success', response.data);
      } catch (error) {
        updateImage(
          newImage.id,
          'error',
          undefined,
          error instanceof Error ? error.message : 'Error al enviar el acta'
        );
      }
    } catch (error) {
      console.error('Error al tomar la foto', error);
    } finally {
      setIsCapturing(false);
    }
  }, [isCapturing, addImage, updateImage]);

  return {
    cameraRef,
    images,
    isCapturing,
    takePicture,
    retryUpload,
    removeImage,
  };
}