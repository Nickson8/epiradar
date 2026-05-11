"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import mockDemographics from "@/data/mockDemographics.json";

export function AgePyramidChart() {
  // Transform data for diverging bar chart (Male = negative, Female = positive)
  const data = mockDemographics.map((item) => ({
    ...item,
    maleVisual: -item.male, 
    femaleVisual: item.female
  }));

  const formatTick = (value: number) => Math.abs(value).toString();

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-slate-200 shadow-lg rounded-md text-sm">
          <p className="font-semibold text-slate-800 mb-2">Faixa Etária: {label}</p>
          <p className="text-blue-600">Masculino: {Math.abs(payload[0].value)}</p>
          <p className="text-pink-600">Feminino: {Math.abs(payload[1].value)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col h-[500px]">
      <h2 className="text-lg font-semibold text-slate-800 mb-6">Demografia (Pirâmide Etária)</h2>
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            stackOffset="sign"
            margin={{ top: 0, right: 30, left: 0, bottom: 0 }}
            barCategoryGap={2}
          >
            <XAxis 
              type="number" 
              tickFormatter={formatTick} 
              stroke="#94a3b8" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              dataKey="ageGroup" 
              type="category" 
              axisLine={false} 
              tickLine={false} 
              stroke="#64748b"
              fontSize={12}
              width={60}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f1f5f9" }} />
            <Legend wrapperStyle={{ paddingTop: "20px" }} />
            <Bar 
              dataKey="maleVisual" 
              name="Masculino" 
              fill="#3b82f6" 
              stackId="a" 
              radius={[4, 0, 0, 4]} 
            />
            <Bar 
              dataKey="femaleVisual" 
              name="Feminino" 
              fill="#ec4899" 
              stackId="a" 
              radius={[0, 4, 4, 0]} 
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
