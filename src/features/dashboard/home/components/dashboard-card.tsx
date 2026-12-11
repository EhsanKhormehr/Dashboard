import type { LucideIcon } from "lucide-react";

type DashboardCardVariant = "purple" | "yellow" | "green" | "orange";

type DashboardCardProps = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  variant: DashboardCardVariant;
};

const variantStyles: Record<DashboardCardVariant, string> = {
  purple: "bg-[#8280FF]",
  yellow: "bg-[#FEC53D]",
  green: "bg-[#4AD991]",
  orange: "bg-[#FF9066]",
};

export default function DashboardCard({
  title,
  value,
  description,
  icon: Icon,
  variant,
}: DashboardCardProps) {
  return (
    <div className="shadow-card bg-surface rounded-2xl p-4">
      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <span className="font-semibold text-dashboard-text">{title}</span>

          <span className="font-bold text-3xl mt-3.5">{value}</span>
        </div>

        <div
          className={`${variantStyles[variant]} text-white size-15 rounded-3xl flex items-center justify-center`}
        >
          <Icon className="size-7" />
        </div>
      </div>

      <p className="mt-7 text-sm text-dashboard-text/60">{description}</p>
    </div>
  );
}
