"use client";

import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import mockTimeSeries from "@/data/mockTimeSeries.json";

type ChartType = "cases" | "hospitalizations" | "deaths" | "incidence";

export function EvolutionCharts() {
  const [activeChart, setActiveChart] = useState<ChartType>("cases");

  const chartConfig = {
    cases: {
      title: "Casos Confirmados",
      dataKeyCurrent: "casesCurrentYear",
      dataKeyPrevious: "casesPreviousYear",
      colorCurrent: "#ef4444", // red
      colorPrevious: "#cbd5e1"
    },
    hospitalizations: {
      title: "Hospitalizações",
      dataKeyCurrent: "hospitalizationsCurrentYear",
      dataKeyPrevious: "hospitalizationsPreviousYear",
      colorCurrent: "#f59e0b", // amber
      colorPrevious: "#cbd5e1"
    },
    deaths: {
      title: "Óbitos",
      dataKeyCurrent: "deathsCurrentYear",
      dataKeyPrevious: "deathsPreviousYear",
      colorCurrent: "#1e293b", // slate-800
      colorPrevious: "#cbd5e1"
    },
    incidence: {
      title: "Taxa de Incidência",
      dataKeyCurrent: "incidenceCurrentYear",
      dataKeyPrevious: "incidencePreviousYear",
      colorCurrent: "#3b82f6", // blue
      colorPrevious: "#cbd5e1"
    }
  };

  const activeConfig = chartConfig[activeChart];

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm mb-10 w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 mb-1">Evolução Temporal</h2>
          <p className="text-sm text-slate-500">Comparativo histórico por Semana Epidemiológica (SE)</p>
        </div>
        
        {/* Toggle Menu */}
        <div className="flex bg-slate-100 p-1 rounded-lg mt-4 md:mt-0 w-full md:w-auto overflow-x-auto">
          {(Object.keys(chartConfig) as ChartType[]).map((key) => (
            <button
              key={key}
              onClick={() => setActiveChart(key)}
              className={`px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors flex-1 md:flex-none ${
                activeChart === key 
                  ? "bg-white text-slate-900 shadow-sm" 
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {chartConfig[key].title}
            </button>
          ))}
        </div>
      </div>
      
      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockTimeSeries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="week" 
              stroke="#94a3b8" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
              minTickGap={20}
              tickFormatter={(val) => `SE${val}`}
            />
            <YAxis 
              stroke="#94a3b8" 
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip 
              contentStyle={{ borderRadius: "8px", border: "1px solid #e2e8f0", fontSize: "12px", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
              labelFormatter={(val) => `Semana ${val}`}
            />
            <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{ fontSize: "14px", paddingBottom: "10px" }} />
            <Line 
              type="monotone" 
              dataKey={activeConfig.dataKeyPrevious} 
              name="Ano Anterior" 
              stroke={activeConfig.colorPrevious} 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey={activeConfig.dataKeyCurrent} 
              name="Ano Atual" 
              stroke={activeConfig.colorCurrent} 
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
