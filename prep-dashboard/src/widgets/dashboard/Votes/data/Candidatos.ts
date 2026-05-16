export interface CandidateChartData {
  name: string;
  votes: number;
}

export interface Candidate {
  id: number;
  name: string;
  party: string;
  photo: string;
  fullImage: string;
  fullImageSize?: string;
  votes: number;
  percentage: number;
  partyLogos: string[];
  chartData: CandidateChartData[];
}

export const candidates: Candidate[] = [
  {
    id: 1,
    name: "Maria Eugenia Campos Galvan",
    party: "PAN / PRD",
    photo: "/Maru Campos.png",
    fullImage: "/Maru.png",
    votes: 493235,
    percentage: 43.5485,
    partyLogos: ["/pan.png"],
    chartData: [
      { name: "En la entidad", votes: 492588 },
      { name: "En el extranjero", votes: 647 },
    ],
  },
  {
    id: 2,
    name: "Juan Carlos Loera De La Rosa",
    party: "Morena / PT",
    photo: "/Juan Carlos Loera.jpeg",
    fullImage: "/juan.png",
    votes: 320400,
    percentage: 28.35,
    partyLogos: ["/morena.png"],
    chartData: [
      { name: "En la entidad", votes: 319950 },
      { name: "En el extranjero", votes: 450 },
    ],
  },
  {
    id: 3,
    name: "Jorge Alfredo Lozoya Santillán",
    party: "Movimiento Ciudadano",
    photo: "/Alfredo Lozoya.jpeg",
    fullImage: "/caballo.png",
    votes: 240100,
    percentage: 21.24,
    partyLogos: ["/movimiento ciudadano.png"],
    chartData: [
      { name: "En la entidad", votes: 239700 },
      { name: "En el extranjero", votes: 400 },
    ],
  },
  {
    id: 4,
    name: "Graciela Ortiz Gonzalez",
    party: "PRI",
    photo: "/Graciela Ortiz.jpeg",
    fullImage: "/chela.png",
    votes: 177850,
    percentage: 15.73,
    partyLogos: ["/pri.png"],
    chartData: [
      { name: "En la entidad", votes: 177500 },
      { name: "En el extranjero", votes: 350 },
    ],
  },
  {
    id: 5,
    name: "Brenda Francisca Rios Prieto ",
    party: "Verde",
    photo: "/Brenda Rios.jpeg",
    fullImage: "/brenda.png",
    votes: 84000,
    percentage: 7.42,
    partyLogos: ["/Partido verde.png"],
    chartData: [
      { name: "En la entidad", votes: 83800 },
      { name: "En el extranjero", votes: 200 },
    ],
  },
];