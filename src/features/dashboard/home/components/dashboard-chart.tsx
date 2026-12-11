"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  getDashboardSales,
  type DashboardSalesPeriod,
  type DashboardSalesPoint,
} from "../services/actions";

type DashboardChartProps = {
  initialData: DashboardSalesPoint[];
};

const chartConfig = {
  sales: {
    label: "Revenue",
    color: "#4379EE",
  },
} satisfies ChartConfig;

const formatCurrency = (value: number) => {
  return `$${value.toLocaleString("en-US")}`;
};

const formatAxisValue = (value: number) => {
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(1)}m`;
  }

  if (value >= 1_000) {
    return `$${(value / 1_000).toFixed(0)}k`;
  }

  return `$${value}`;
};

export default function DashboardChart({ initialData }: DashboardChartProps) {
  const [chartData, setChartData] = useState(initialData);
  const [period, setPeriod] = useState<DashboardSalesPeriod>("12m");

  const [isPending, startTransition] = useTransition();

  const handlePeriodChange = (value: string) => {
    if (!["7d", "30d", "12m"].includes(value)) return;

    const selectedPeriod = value as DashboardSalesPeriod;

    setPeriod(selectedPeriod);

    startTransition(async () => {
      try {
        const data = await getDashboardSales(selectedPeriod);
        setChartData(data);
      } catch {
        toast.error("Unable to load sales data.");
      }
    });
  };

  return (
    <Card className="shadow-card">
      <CardHeader className="flex items-center gap-2 space-y-0 py-5 sm:flex-row">
        <CardTitle className="font-bold text-2xl">Sales Details</CardTitle>

        <Select
          value={period}
          onValueChange={handlePeriodChange}
          disabled={isPending}
        >
          <SelectTrigger className="w-[170px] rounded-lg sm:ml-auto">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>

          <SelectContent className="rounded-xl">
            <SelectItem value="7d">Last 7 Days</SelectItem>
            <SelectItem value="30d">Last 30 Days</SelectItem>
            <SelectItem value="12m">Last 12 Months</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>

      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className={`h-[400px] w-full transition-opacity ${
            isPending ? "opacity-50" : ""
          }`}
        >
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="fillSales" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-sales)"
                  stopOpacity={0.3}
                />

                <stop
                  offset="95%"
                  stopColor="var(--color-sales)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid vertical={false} />

            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={25}
            />

            <YAxis
              domain={[0, "auto"]}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={formatAxisValue}
            />

            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  formatter={(value) => formatCurrency(Number(value))}
                />
              }
            />

            <Area
              dataKey="sales"
              type="natural"
              fill="url(#fillSales)"
              stroke="var(--color-sales)"
              strokeWidth={3}
            />

            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
