import { useMemo, useState } from "react";
import { Select } from "@/shared/UI/Select/Select";

const municipios = [
  { value: "todos", label: "Todos" },
  { value: "chihuahua", label: "Chihuahua" },
  { value: "juarez", label: "Juárez" },
  { value: "cuauhtemoc", label: "Cuauhtémoc" },
  { value: "delicias", label: "Delicias" },
  { value: "hidalgo-del-parral", label: "Hidalgo del Parral" },
  { value: "nuevo-casas-grandes", label: "Nuevo Casas Grandes" },
  { value: "camargo", label: "Camargo" },
  { value: "jimenez", label: "Jiménez" },
  { value: "meoqui", label: "Meoqui" },
  { value: "guachochi", label: "Guachochi" },
];

const seccionesPorMunicipio: Record<string, { value: string; label: string }[]> = {
  todos: [{ value: "todas", label: "Todas" }],
  chihuahua: [
    { value: "101", label: "Sección 101" },
    { value: "102", label: "Sección 102" },
    { value: "103", label: "Sección 103" },
  ],
  juarez: [
    { value: "201", label: "Sección 201" },
    { value: "202", label: "Sección 202" },
    { value: "203", label: "Sección 203" },
  ],
  cuauhtemoc: [
    { value: "301", label: "Sección 301" },
    { value: "302", label: "Sección 302" },
  ],
  delicias: [
    { value: "401", label: "Sección 401" },
    { value: "402", label: "Sección 402" },
  ],
  "hidalgo-del-parral": [
    { value: "501", label: "Sección 501" },
    { value: "502", label: "Sección 502" },
  ],
  "nuevo-casas-grandes": [
    { value: "601", label: "Sección 601" },
    { value: "602", label: "Sección 602" },
  ],
  camargo: [
    { value: "701", label: "Sección 701" },
    { value: "702", label: "Sección 702" },
  ],
  jimenez: [
    { value: "801", label: "Sección 801" },
    { value: "802", label: "Sección 802" },
  ],
  meoqui: [
    { value: "901", label: "Sección 901" },
    { value: "902", label: "Sección 902" },
  ],
  guachochi: [
    { value: "1001", label: "Sección 1001" },
    { value: "1002", label: "Sección 1002" },
  ],
};

export const Sidebar = () => {
  const [municipio, setMunicipio] = useState("todos");
  const [seccion, setSeccion] = useState("");

  const secciones = useMemo(() => {
    return seccionesPorMunicipio[municipio] ?? [];
  }, [municipio]);

  const handleMunicipioChange = (value: string) => {
    setMunicipio(value);
    setSeccion("");
  };

  return (
    <aside className="w-[288px] min-h-screen bg-[#7F7CE6] text-white">
      <div className="flex h-[148px] items-center justify-center border-b border-stone-300 bg-[#fcfafa] px-5">
        <img
          src="/IEE logo.png"
          alt="Logo IEE"
          className="max-h-[120px] max-w-[210px] object-contain"
        />
      </div>

      <div className="px-5 pt-6">
        <h2 className="mb-4 text-xl">Detalle por:</h2>

        <div className="mb-5">
          <p className="mb-2 text-lg">Municipio</p>
          <Select
            value={municipio}
            onChange={handleMunicipioChange}
            placeholder="Todos"
            options={municipios}
          />
        </div>

        <div>
          <p className="mb-2 text-lg">Sección</p>
          <Select
            value={seccion}
            onChange={setSeccion}
            placeholder=""
            options={secciones}
          />
        </div>
      </div>
    </aside>
  );
};