import type { Candidate } from "./data/Candidatos";
import { CandidatosBarChart } from "./CandidatosBarChart";

interface CandidatosDetailProps {
  candidate: Candidate;
  maxVotes: number;
}

export const CandidatosDetail = ({
  candidate,
  maxVotes,
}: CandidatosDetailProps) => {
  return (
    <div className="relative grid min-w-0 grid-cols-1 items-end xl:grid-cols-[minmax(0,1fr)_280px]">
      <div className="relative flex h-full min-h-[520px] items-end justify-center overflow-hidden">
        <img
          src={candidate.fullImage}
          alt={candidate.name}
          className={`${candidate.fullImageSize ?? "max-h-[620px] max-w-[420px]"} w-auto object-contain`}
        />
      </div>

      <CandidatosBarChart data={candidate.chartData} maxVotes={maxVotes} />
    </div>
  );
};