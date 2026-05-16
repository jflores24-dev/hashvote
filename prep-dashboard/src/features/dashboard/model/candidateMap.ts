import type { ActaRecord } from "@/entities/actas/model/types";

type CandidateKey = keyof Pick<
  ActaRecord,
  | "pan"
  | "pri"
  | "prd"
  | "verde"
  | "morena"
  | "movimientoCiudadano"
  | "noRegistrados"
  | "nulos"
>;

export interface CandidateMapItem {
  key: CandidateKey;
  party: string;
  candidate: string;
  color: string;
}

export const CandidateMap: CandidateMapItem[] = [
  { key: "pan", party: "PAN", candidate: "Candidato PAN", color: "#2563EB" },
  { key: "pri", party: "PRI", candidate: "Candidato PRI", color: "#DC2626" },
  { key: "prd", party: "PRD", candidate: "Candidato PRD", color: "#FACC15" },
  { key: "verde", party: "VERDE", candidate: "Candidato Verde", color: "#16A34A" },
  { key: "morena", party: "MORENA", candidate: "Candidato Morena", color: "#7F1D1D" },
  { key: "movimientoCiudadano", party: "MC", candidate: "Candidato MC", color: "#F97316" },
  { key: "noRegistrados", party: "No registrados", candidate: "No registrados", color: "#6B7280" },
  { key: "nulos", party: "Nulos", candidate: "Votos nulos", color: "#111827" },
];