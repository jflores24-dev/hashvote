import { FaUserGroup } from "react-icons/fa6";
import { GiVote } from "react-icons/gi";
import { DonutCard } from "@/shared/UI/DonutCard/DonutCard";
import { FiCalendar } from "react-icons/fi";

export const ProgressCards = () => {
  return (
    <section className="w-full">
      <h2 className="mb-3 text-lg font-bold text-stone-600">
        Avance Entidad
      </h2>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <DonutCard
          title={"Actas\nCapturadas"}
          subtitle="162,517 de 170,648"
          value={95.2352}
          icon={GiVote}
        />

        <DonutCard
          title={"Participación\nCiudadana"}
          value={60.9253}
          icon={FaUserGroup}
        />

        <div className="h-[150px] w-full max-w-[300px] rounded-xl bg-[#7F7CE6] p-4 text-white">
            <FiCalendar className="mb-4 text-4xl text-white" />

            <h3 className="mb-4 text-lg font-bold leading-tight">
                Último Corte
            </h3>

            <div className="flex items-center gap-4 text-sm font-medium">
                <p className="whitespace-nowrap">03 de junio 2024</p>

                <div className="h-9 w-[2px] bg-white/80" />

                <div className="leading-tight">
                <p>Tiempo del Centro</p>
                <p>20:05 h UTC-6</p>
                </div>
            </div>
            </div>
      </div>
    </section>
  );
};