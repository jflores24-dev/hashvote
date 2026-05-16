interface SummaryCardsProps {
  totalVotes: number;
  totalActas: number;
  totalNulos: number;
  totalNoRegistrados: number;
}

export const SummaryCards = ({
  totalVotes,
  totalActas,
  totalNulos,
  totalNoRegistrados,
}: SummaryCardsProps) => {
  const cards = [
    {
      title: "Votos totales",
      value: totalVotes,
    },
    {
      title: "Actas procesadas",
      value: totalActas,
    },
    {
      title: "Votos nulos",
      value: totalNulos,
    },
    {
      title: "No registrados",
      value: totalNoRegistrados,
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-4">
      {cards.map((card) => (
        <article
          key={card.title}
          className="rounded-2xl bg-white p-5 shadow-sm"
        >
          <p className="text-sm text-stone-500">{card.title}</p>
          <h3 className="mt-2 text-2xl font-bold text-stone-800">
            {card.value}
          </h3>
        </article>
      ))}
    </section>
  );
};