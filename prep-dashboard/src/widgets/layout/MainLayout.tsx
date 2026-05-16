import { Sidebar } from "./Sidebar";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Select } from "@/shared/UI/Select/Select";

interface MainLayoutProps {
  children: React.ReactNode;
}

const electionTabs = [
  { label: "Gubernatura", to: "/dashboard/gubernatura" },
  { label: "Diputaciones", to: "/dashboard/diputaciones" },
  { label: "Ayuntamientos", to: "/dashboard/ayuntamientos" },
  { label: "Sindicaturas", to: "/dashboard/sindicaturas" },
];

export const MainLayout = ({ children }: MainLayoutProps) => {
  const [voteType, setVoteType] = useState("");

  return (
    <div className="flex min-h-screen w-full bg-[#f7f7f7]">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="px-8 pt-6">
          <h1 className="text-3xl font-extrabold text-black">
            Programa de Resultados Electorales Preliminares 2026
          </h1>

          <p className="text-xl text-black">
            Elecciones Estatales de Chihuahua
          </p>

          <nav className="mt-4 border-b border-gray-300">
            <div className="flex min-w-0 items-center justify-between gap-6">
              <div className="flex min-w-0 flex-wrap justify-start gap-8">
                {electionTabs.map((tab) => (
                  <NavLink
                    key={tab.to}
                    to={tab.to}
                    className={({ isActive }) =>
                      `whitespace-nowrap pb-3 text-2xl font-bold transition-colors ${
                        isActive
                          ? "border-b-4 border-[#5b57c8] text-[#5b57c8]"
                          : "text-stone-500 hover:text-[#5b57c8]"
                      }`
                    }
                  >
                    {tab.label}
                  </NavLink>
                ))}
              </div>

              <div className="mb-2 w-[230px] shrink-0">
                <Select
                  value={voteType}
                  onChange={setVoteType}
                  placeholder="Tipo de votación"
                  options={[
                    { value: "candidatura", label: "Por candidatura" },
                    {
                      value: "partido",
                      label: "Por partido político y candidatura independiente",
                    },
                  ]}
                />
              </div>
            </div>
          </nav>
        </header>

        <main className="min-w-0 flex-1 px-8 py-6">{children}</main>
      </div>
    </div>
  );
};