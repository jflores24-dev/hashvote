import { prisma } from "../data/postgres";

export interface CreateRecordDTO {
  success: boolean;
  seccion: string;
  casilla: string;
  municipio: string;
  pan: number;
  pri: number;
  prd: number;
  verde: number;
  morena: number;
  movimientoCiudadano: number;
  noRegistrados: number;
  nulos: number;
  total: number;
}

export const createRecord = async (data: CreateRecordDTO) => {
  return prisma.record.create({
    data,
  });
};

export const allRecords = async () => {
  return prisma.record.findMany();
};
