import type { IconType } from "react-icons";

interface DonutCardProps {
  title: string;
  value: number;
  icon: IconType;
  subtitle?: string;
  color?: string;
  chartColor?: string;
  restColor?: string;
  suffix?: string;
  decimals?: number;
}

export const DonutCard = ({
  title,
  value,
  icon: Icon,
  subtitle,
  color = "#7F7CE6",
  chartColor = "#5A57BD",
  restColor = "#CEC7FF",
  suffix = "%",
  decimals = 4,
}: DonutCardProps) => {
  return (
    <div
      className="h-[150px] w-full max-w-[300px] rounded-xl p-4"
      style={{ backgroundColor: color }}
    >
      <div className="flex h-full items-center justify-between">
        <div className="flex flex-col justify-center text-white">
          <Icon className="mb-3 text-4xl" />

          <h3 className="whitespace-pre-line text-base font-bold leading-tight">
            {title}
          </h3>

          {subtitle && (
            <p className="mt-2 text-sm font-medium text-white/90">
              {subtitle}
            </p>
          )}
        </div>

        <div
          className="flex h-[115px] w-[115px] items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(${chartColor} ${value}%, ${restColor} 0)`,
          }}
        >
          <div
            className="flex h-[78px] w-[78px] items-center justify-center rounded-full text-xs font-bold"
            style={{
              backgroundColor: "#FFFFFF",
              color: chartColor,
            }}
          >
            {value.toFixed(decimals)} {suffix}
          </div>
        </div>
      </div>
    </div>
  );
};