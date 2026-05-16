import { useEffect, useMemo, useState } from "react";
import { ProgressCards } from "@/widgets/dashboard/cards/ProgressCards";
import { actasApi, type ActaRecord } from "@/entities/actas";
import { mapVotesByParty } from "@/features/dashboard/model/mapVotesByParty";
import { candidates } from "@/widgets/dashboard/Votes/data/Candidatos";
import { CandidatosCard } from "@/widgets/dashboard/Votes/CandidatosCard";
import { CandidatosDetail } from "@/widgets/dashboard/Votes/CandidatosDetail";
import { dummyActaRecords } from "@/features/dashboard/model/dummyActaRecords";
import { getRecordTotalVotes } from "@/features/dashboard/model/actaTotals";
import {
  MUNICIPIO_TODOS,
  SECCION_TODAS,
  useDashboardFilters,
} from "@/features/dashboard/model/dashboardFilters";

const getRecordsFromResponse = (response: unknown): ActaRecord[] => {
  if (Array.isArray(response)) {
    return response;
  }

  if (response && typeof response === "object") {
    const res = response as {
      data?: unknown;
      records?: unknown;
    };

    if (Array.isArray(res.records)) {
      return res.records as ActaRecord[];
    }

    if (Array.isArray(res.data)) {
      return res.data as ActaRecord[];
    }

    if (res.data && typeof res.data === "object") {
      const nestedData = res.data as {
        records?: unknown;
      };

      if (Array.isArray(nestedData.records)) {
        return nestedData.records as ActaRecord[];
      }
    }
  }

  return [];
};

const normalizeText = (value: string) => {
  return value.trim().toUpperCase();
};

export const Dashboard = () => {
  const [records, setRecords] = useState<ActaRecord[]>(dummyActaRecords);
  const [selectedCandidateId, setSelectedCandidateId] = useState(1);
  const { municipio, seccion } = useDashboardFilters();

  useEffect(() => {
    const loadRecords = async () => {
      try {
        const response = await actasApi.getAllRecords();

        console.log("Respuesta API:", response);

        const apiRecords = getRecordsFromResponse(response);

        console.log("Records normalizados:", apiRecords);

        setRecords(apiRecords.length > 0 ? apiRecords : dummyActaRecords);
      } catch (error) {
        console.error("Error al cargar actas:", error);
        setRecords(dummyActaRecords);
      }
    };

    loadRecords();
  }, []);

  const filteredRecords = useMemo(() => {
    return records.filter((record) => {
      const matchMunicipio =
        municipio === MUNICIPIO_TODOS ||
        normalizeText(record.municipio ?? "") === normalizeText(municipio);

      const matchSeccion =
        seccion === SECCION_TODAS || String(record.seccion ?? "") === seccion;

      return matchMunicipio && matchSeccion;
    });
  }, [records, municipio, seccion]);

  const votesByParty = useMemo(() => {
    return mapVotesByParty(filteredRecords);
  }, [filteredRecords]);

  const totalVotes = useMemo(() => {
    return filteredRecords.reduce((acc, record) => {
      return acc + getRecordTotalVotes(record);
    }, 0);
  }, [filteredRecords]);

  const totalRecordsByFilter = useMemo(() => {
    if (municipio === MUNICIPIO_TODOS) {
      return records.length;
    }

    return records.filter((record) => {
      return normalizeText(record.municipio ?? "") === normalizeText(municipio);
    }).length;
  }, [records, municipio]);

  const candidatesWithRealVotes = useMemo(() => {
    return candidates.map((candidate) => {
      const votes = votesByParty[candidate.partyKey] ?? 0;
      const percentage = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;

      return {
        ...candidate,
        votes,
        percentage,
        chartData: candidate.chartData.map((item) => ({
          ...item,
          // ✅ antes: item.name === "En la entidad" ? votes : 0
          votes: item.name === "En la entidad" ? votes : item.votes,
        })),
      };
    });
  }, [votesByParty, totalVotes]);

  const selectedCandidate =
    candidatesWithRealVotes.find(
      (candidate) => candidate.id === selectedCandidateId
    ) ?? candidatesWithRealVotes[0];

  const maxVotes = Math.max(
    ...selectedCandidate.chartData.map((item) => item.votes),
    1
  );

  return (
    <div className="min-w-0">
      <ProgressCards
        totalVotes={totalVotes}
        capturedRecords={filteredRecords.length}
        totalRecords={totalRecordsByFilter || records.length || 1}
      />

      <section className="mt-6 grid w-full min-w-0 grid-cols-[380px_minmax(0,1fr)] gap-6">
        <div className="min-w-0 space-y-3">
          {candidatesWithRealVotes.map((candidate) => (
            <CandidatosCard
              key={candidate.id}
              candidate={candidate}
              isSelected={candidate.id === selectedCandidate.id}
              onClick={() => setSelectedCandidateId(candidate.id)}
            />
          ))}
        </div>

        <div className="min-w-0">
          <CandidatosDetail candidate={selectedCandidate} maxVotes={maxVotes} />
        </div>
      </section>
    </div>
  );
};