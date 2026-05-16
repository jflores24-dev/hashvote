import type { ActaRecord } from "@/entities/actas/model/types";
import { CandidateMap } from "@/features/dashboard/model/candidateMap";

export const mapOcrVotes = (records: ActaRecord[]) => {
  return CandidateMap.map((item) => {
    const votes = records.reduce((acc, record) => {
      return acc + Number(record[item.key] ?? 0);
    }, 0);

    return {
      party: item.party,
      candidate: item.candidate,
      votes,
      color: item.color,
    };
  });
};