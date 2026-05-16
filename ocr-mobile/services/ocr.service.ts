import { BASE_URL } from '../constants/config';
import { OcrResponse } from '../types/ocr.types';

export async function uploadImageForOCR(uri: string): Promise<OcrResponse> {
  const formData = new FormData();

  formData.append('image', {
    uri,
    name: `acta_${Date.now()}.jpg`,
    type: 'image/jpeg',
  } as any);

  const response = await fetch(`${BASE_URL}/api/actas/process`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Error del servidor: ${response.status}`);
  }

  const data = await response.json();

  return data;
}