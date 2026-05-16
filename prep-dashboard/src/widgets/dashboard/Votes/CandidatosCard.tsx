import type { Candidate } from "./data/Candidatos";

interface CandidatosCardProps {
  candidate: Candidate;
  isSelected: boolean;
  onClick: () => void;
}

export const CandidatosCard = ({
  candidate,
  isSelected,
  onClick,
}: CandidatosCardProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex min-h-[130px] w-full items-center gap-6 rounded-xl p-4 text-left transition ${
        isSelected ? "bg-[#F1EFFF]" : "hover:bg-stone-100"
      }`}
    >
      <div className="pointer-events-none absolute right-6 top-4 z-20 hidden rounded-md bg-stone-500 px-4 py-2 text-sm font-semibold text-white group-hover:block">
        <p>Total de votos: {candidate.votes.toLocaleString("es-MX")}</p>
        <p>Porcentaje: {candidate.percentage.toFixed(4)}%</p>
      </div>

      <img
        src={candidate.photo}
        alt={candidate.name}
        className="h-20 w-20 shrink-0 rounded-full object-cover"
      />

      <div className="min-w-0 flex-1">
        <p className="mb-2 truncate text-sm font-bold text-stone-900">
          {candidate.name}
        </p>

        <div className="h-3 w-full rounded-full bg-[#D5CCFF]">
          <div
            className="h-3 rounded-full bg-[#5A57BD]"
            style={{ width: `${candidate.percentage}%` }}
          />
        </div>

        <div className="mt-2 flex items-center gap-1">
          {candidate.partyLogos.map((logo) => (
            <img
              key={logo}
              src={logo}
              alt={candidate.party}
              className="h-8 w-8 shrink-0 object-contain"
            />
          ))}
        </div>
      </div>
    </button>
  );
};