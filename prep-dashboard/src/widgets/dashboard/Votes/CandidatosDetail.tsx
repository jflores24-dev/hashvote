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
    <div className="relative grid min-w-0 grid-cols-[minmax(0,1fr)_280px] items-end">
      <div className="relative flex min-h-[520px] min-w-0 items-end justify-center overflow-hidden">
        <img
          src={candidate.fullImage}
          alt={candidate.name}
          className={`${candidate.fullImageSize ?? "max-h-[550px] max-w-[420px]"} w-auto object-contain`}
        />
      </div>

      <div className="min-w-0">
        <CandidatosBarChart data={candidate.chartData} maxVotes={maxVotes} />
      </div>
    </div>
  );
};