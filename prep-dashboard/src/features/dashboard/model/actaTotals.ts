import type { ActaRecord } from "@/entities/actas";

export const getRecordTotalVotes = (record: ActaRecord) => {
  const total = Number(record.total ?? 0);

  if (total > 0) {
    return total;
  }

  return (
    Number(record.pan ?? 0) +
    Number(record.pri ?? 0) +
    Number(record.prd ?? 0) +
    Number(record.verde ?? 0) +
    Number(record.morena ?? 0) +
    Number(record.movimientoCiudadano ?? 0) +
    Number(record.noRegistrados ?? 0) +
    Number(record.nulos ?? 0)
  );
};