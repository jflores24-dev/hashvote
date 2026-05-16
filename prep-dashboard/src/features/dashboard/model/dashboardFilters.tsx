import { createContext, useContext, useState } from "react";

export const SECCION_TODAS = "TODAS";
export const MUNICIPIO_TODOS = "TODOS";

interface DashboardFiltersContextValue {
  municipio: string;
  seccion: string;
  setMunicipio: (value: string) => void;
  setSeccion: (value: string) => void;
}

const DashboardFiltersContext =
  createContext<DashboardFiltersContextValue | null>(null);

export const DashboardFiltersProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [municipio, setMunicipio] = useState(MUNICIPIO_TODOS); // ✅ antes: "JUAREZ"
  const [seccion, setSeccion] = useState(SECCION_TODAS);        // ✅ antes: "456"

  return (
    <DashboardFiltersContext.Provider
      value={{
        municipio,
        seccion,
        setMunicipio,
        setSeccion,
      }}
    >
      {children}
    </DashboardFiltersContext.Provider>
  );
};

export const useDashboardFilters = () => {
  const context = useContext(DashboardFiltersContext);
  if (!context) {
    throw new Error(
      "useDashboardFilters debe usarse dentro de DashboardFiltersProvider"
    );
  }
  return context;
};