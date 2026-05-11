"use client";

import dynamic from "next/dynamic";
import { KpiGrid } from "@/components/KPIs/KpiGrid";
import { AgePyramidChart } from "@/components/Charts/AgePyramidChart";
import { EvolutionCharts } from "@/components/Charts/EvolutionCharts";
import { ComparativeChart } from "@/components/Charts/ComparativeChart";

const EpidemiologicalMap = dynamic(
  () => import("@/components/Map/EpidemiologicalMap"),
  { ssr: false, loading: () => <div className="bg-slate-100 rounded-xl h-[500px] flex items-center justify-center text-slate-400">Carregando mapa...</div> }
);

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Visão Executiva</h1>
        <p className="text-slate-500 mt-1">Resumo global epidemiológico e situação territorial.</p>
      </div>
      
      <KpiGrid />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="col-span-1 lg:col-span-2">
          <EpidemiologicalMap />
        </div>
        <div className="col-span-1">
          <AgePyramidChart />
        </div>
      </div>

      <div className="w-full">
        <EvolutionCharts />
        <ComparativeChart />
      </div>
    </div>
  );
}
