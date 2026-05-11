"use client";

import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import mockTimeSeries from "@/data/mockTimeSeries.json";

type MetricType = "casesCurrentYear" | "hospitalizationsCurrentYear" | "deathsCurrentYear" | "incidenceCurrentYear";

const metricsConfig = {
  casesCurrentYear: { label: "Casos", color: "#ef4444" },
  hospitalizationsCurrentYear: { label: "Hospitalizações", color: "#f59e0b" },
  deathsCurrentYear: { label: "Óbitos", color: "#1e293b" },
  incidenceCurrentYear: { label: "Incidência", color: "#3b82f6" }
};

export function ComparativeChart() {
  const [metric1, setMetric1] = useState<MetricType>("casesCurrentYear");
  const [metric2, setMetric2] = useState<MetricType>("deathsCurrentYear");

  const conf1 = metricsConfig[metric1];
  const conf2 = metricsConfig[metric2];

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm mb-10 w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800 mb-1">Análise Comparativa de Impacto</h2>
          <p className="text-sm text-slate-500">Cruze dados para analisar a correlação entre duas variáveis do Ano Atual</p>
        </div>
        
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
            <span className="px-3 text-sm font-medium text-slate-500 bg-slate-100 border-r border-slate-200 py-2">Eixo 1</span>
            <select 
              value={metric1} 
              onChange={(e) => setMetric1(e.target.value as MetricType)}
              className="px-3 py-2 bg-transparent text-sm font-semibold text-slate-700 outline-none cursor-pointer border-none"
              style={{ color: conf1.color }}
            >
              {Object.entries(metricsConfig).map(([key, config]) => (
                <option key={`m1-${key}`} value={key} disabled={key === metric2}>{config.label}</option>
              ))}
            </select>
          </div>
          
          <span className="text-slate-400 font-bold text-sm">X</span>
          
          <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
            <span className="px-3 text-sm font-medium text-slate-500 bg-slate-100 border-r border-slate-200 py-2">Eixo 2</span>
            <select 
              value={metric2} 
              onChange={(e) => setMetric2(e.target.value as MetricType)}
              className="px-3 py-2 bg-transparent text-sm font-semibold text-slate-700 outline-none cursor-pointer border-none"
              style={{ color: conf2.color }}
            >
              {Object.entries(metricsConfig).map(([key, config]) => (
                <option key={`m2-${key}`} value={key} disabled={key === metric1}>{config.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockTimeSeries} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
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
              labelFormatter={(val) => `Semana Epidemiológica ${val}`}
            />
            <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{ fontSize: "14px", paddingBottom: "10px" }} />
            
            <Line 
              type="monotone" 
              dataKey={metric1} 
              name={conf1.label} 
              stroke={conf1.color} 
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
            <Line 
              type="monotone" 
              dataKey={metric2} 
              name={conf2.label} 
              stroke={conf2.color} 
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
