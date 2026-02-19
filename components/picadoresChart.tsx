"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Cell,
  ReferenceLine,
  Label,
  LabelList,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { ChartNoAxesCombined } from "lucide-react";

const chartData = [
  { picador: "Picador A", local: "Pátio 1 - Setor Norte", volume: 450 },
  { picador: "Picador B", local: "Pátio 1 - Setor Sul", volume: 120 },
  { picador: "Picador C", local: "Pátio 2", volume: 850 },
  { picador: "Picador D", local: "Pátio 3 - Entrada", volume: 320 },
  { picador: "Picador E", local: "Pátio 3 - Saída", volume: 90 },
];

const chartConfig = {
  volume: {
    label: "Volume (m³)",
    color: "#16a34a",
  },
} satisfies ChartConfig;

export function PicadoresChart() {
  return (
    <Card className="w-full shadow-sm rounded-xl bg-white">
      <CardHeader>
        <div className="flex gap-4 items-center mb-2">
          <div className="bg-green-700 p-2 rounded-md text-white flex items-center justify-center">
            <ChartNoAxesCombined size={24} />
          </div>
          <div>
            <CardTitle className="text-xl text-green-700 font-bold leading-tight">
              Monitoramento do Estoque de Picadores
            </CardTitle>
            <CardDescription className="text-md text-gray-600 mt-1">
              Acompanhamento de volume disponível por picador.{" "}
              <span className="text-red-500 font-bold text-lg">Vermelho</span>{" "}
              indica nível crítico (abaixo de 200 m³).
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
          <BarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{ left: 0, right: 50, top: 0, bottom: 0 }}
          >
            <CartesianGrid
              horizontal={false}
              vertical={true}
              strokeDasharray="3 3"
            />

            <XAxis type="number" dataKey="volume" hide />

            <YAxis
              dataKey="picador"
              type="category"
              tickLine={false}
              axisLine={false}
              width={150}
              tick={({ x, y, payload }) => {
                const data = chartData.find((d) => d.picador === payload.value);
                return (
                  <g transform={`translate(${x},${y})`}>
                    <text
                      x={0}
                      y={0}
                      dy={-5}
                      textAnchor="end"
                      className="fill-gray-900 font-bold text-xs"
                    >
                      {payload.value}
                    </text>
                    <text
                      x={0}
                      y={0}
                      dy={10}
                      textAnchor="end"
                      className="fill-gray-500 text-[10px]"
                    >
                      {data?.local}
                    </text>
                  </g>
                );
              }}
            />

            <ChartTooltip
              cursor={{ fill: "transparent" }}
              content={<ChartTooltipContent indicator="line" />}
            />

            <Bar
              dataKey="volume"
              layout="vertical"
              radius={[0, 5, 5, 0]}
              barSize={30}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.volume < 200 ? "#ef4444" : "#16a34a"}
                />
              ))}
              <LabelList
                dataKey="volume"
                position="right"
                className="fill-foreground font-bold"
                formatter={(val: number) => val}
              />
            </Bar>

            <ReferenceLine x={200} stroke="#ef4444" strokeDasharray="3 3">
              <Label
                value="Crítico"
                position="insideTop"
                fill="#ef4444"
                fontSize={10}
                offset={10}
              />
            </ReferenceLine>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
