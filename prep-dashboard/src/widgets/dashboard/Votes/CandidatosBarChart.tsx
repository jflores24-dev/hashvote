import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import type { CandidateChartData } from "./data/Candidatos";

interface CandidatosBarChartProps {
  data: CandidateChartData[];
  maxVotes: number;
}

export const CandidatosBarChart = ({
  data,
  maxVotes,
}: CandidatosBarChartProps) => {
  return (
    <div className="h-[390px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 30, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid vertical={false} strokeDasharray="0" stroke="#E7E5E4" />

          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 13, fontWeight: 700, fill: "#1C1917" }}
          />

          <YAxis
            hide
            type="number"
            domain={[0, maxVotes]}
            allowDataOverflow
          />

          <Bar dataKey="votes" fill="#5A57BD" radius={[2, 2, 0, 0]}>
            <LabelList
              dataKey="votes"
              position="top"
              formatter={(value) => Number(value).toLocaleString("es-MX")}              
              style={{
                fontSize: 14,
                fontWeight: 700,
                fill: "#1C1917",
              }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};