import { useState } from "react";
import { candidates } from "./data/Candidatos";
import { CandidatosCard } from "./CandidatosCard";
import { CandidatosDetail } from "./CandidatosDetail";

const orderedCandidates = [...candidates].sort((a, b) => b.votes - a.votes);

const maxVotes = Math.max(
  ...orderedCandidates.map((candidate) => candidate.votes)
);

export const Candidatos = () => {
  const [selectedCandidate, setSelectedCandidate] = useState(orderedCandidates[0]);

  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-stone-900">
        Votos en Actas Contabilizadas
      </h2>

      <div className="grid min-h-[500px] grid-cols-1 rounded-2xl border-2 border-[#5A57BD] bg-white p-6 xl:grid-cols-[520px_minmax(0,1fr)]">
        <div className="space-y-4">
          {orderedCandidates.map((candidate) => (
            <CandidatosCard
              key={candidate.id}
              candidate={candidate}
              isSelected={selectedCandidate.id === candidate.id}
              onClick={() => setSelectedCandidate(candidate)}
            />
          ))}
        </div>

        <CandidatosDetail
          candidate={selectedCandidate}
          maxVotes={maxVotes}
        />
      </div>
    </section>
  );
};