-- CreateTable
CREATE TABLE "Record" (
    "id" SERIAL NOT NULL,
    "success" BOOLEAN NOT NULL,
    "seccion" VARCHAR NOT NULL,
    "casilla" VARCHAR NOT NULL,
    "municipio" VARCHAR NOT NULL,
    "pan" INTEGER NOT NULL,
    "pri" INTEGER NOT NULL,
    "prd" INTEGER NOT NULL,
    "verde" INTEGER NOT NULL,
    "morena" INTEGER NOT NULL,
    "movimiento_ciudadano" INTEGER NOT NULL,
    "candidatos_no_registrados" INTEGER NOT NULL,
    "votos_nulos" INTEGER NOT NULL,

    CONSTRAINT "Record_pkey" PRIMARY KEY ("id")
);
