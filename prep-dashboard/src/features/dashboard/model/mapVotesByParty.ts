import type { ActaRecord } from "@/entities/actas";

export const mapVotesByParty = (records: ActaRecord[]) => {
  return {
    pan: records.reduce((acc, item) => acc + Number(item.pan ?? 0), 0),
    pri: records.reduce((acc, item) => acc + Number(item.pri ?? 0), 0),
    prd: records.reduce((acc, item) => acc + Number(item.prd ?? 0), 0),
    verde: records.reduce((acc, item) => acc + Number(item.verde ?? 0), 0),
    morena: records.reduce((acc, item) => acc + Number(item.morena ?? 0), 0),
    movimientoCiudadano: records.reduce(
      (acc, item) => acc + Number(item.movimientoCiudadano ?? 0),
      0
    ),
  };
};