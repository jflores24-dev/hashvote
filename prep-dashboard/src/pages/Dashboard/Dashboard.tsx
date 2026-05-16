import { ProgressCards } from "@/widgets/dashboard/cards/ProgressCards";
import { Candidatos } from "@/widgets/dashboard/Votes/Candidatos";

export const Dashboard = () => {
  return (
    <main className="min-h-screen w-full bg-[#F4F1F1]">
      <section className="p-6">
        <ProgressCards />

        <div className="mt-6">
          <Candidatos />
        </div>
      </section>
    </main>
  );
};