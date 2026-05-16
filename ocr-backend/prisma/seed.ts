// prisma/seeds/record.seed.ts

import { prisma } from "../src/data/postgres";

async function main() {
  await prisma.record.createMany({
    data: [
      {
        success: true,
        seccion: "1201",
        casilla: "B",
        municipio: "JUAREZ",
        pan: 120,
        pri: 80,
        prd: 15,
        verde: 22,
        morena: 210,
        movimientoCiudadano: 95,
        noRegistrados: 2,
        nulos: 5,
        total: 549,
      },
      {
        success: true,
        seccion: "1202",
        casilla: "C1",
        municipio: "CHIHUAHUA",
        pan: 98,
        pri: 70,
        prd: 10,
        verde: 12,
        morena: 180,
        movimientoCiudadano: 110,
        noRegistrados: 1,
        nulos: 3,
        total: 484,
      },
      {
        success: true,
        seccion: "1203",
        casilla: "B",
        municipio: "DELICIAS",
        pan: 140,
        pri: 65,
        prd: 8,
        verde: 18,
        morena: 250,
        movimientoCiudadano: 75,
        noRegistrados: 0,
        nulos: 4,
        total: 560,
      },
    ],
  });

  console.log("✅ Seed completed");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
