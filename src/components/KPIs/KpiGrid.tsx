import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import mockKpis from "@/data/mockKpis.json";

interface KpiData {
  value: number;
  variation: number;
}

interface KpiCardProps {
  title: string;
  data: KpiData;
  inverseColors?: boolean; // Se verdadeiro, um aumento (positivo) é ruim (vermelho). Por exemplo, casos e mortes.
  isPercentage?: boolean;
}

function KpiCard({ title, data, inverseColors = true, isPercentage = false }: KpiCardProps) {
  const isPositive = data.variation > 0;
  const isNeutral = data.variation === 0;

  // Se for casos/mortes (inverseColors = true): Aumento = Ruim (Vermelho), Queda = Bom (Verde)
  let variationColor = "text-slate-500";
  if (!isNeutral) {
    if (inverseColors) {
      variationColor = isPositive ? "text-red-600" : "text-emerald-600";
    } else {
      variationColor = isPositive ? "text-emerald-600" : "text-red-600";
    }
  }

  const formattedValue = isPercentage
    ? `${data.value.toLocaleString("pt-BR")}%`
    : data.value.toLocaleString("pt-BR");

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
      <h3 className="text-sm font-medium text-slate-500 mb-2">{title}</h3>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-bold text-slate-900">{formattedValue}</span>
        
        <div className={`flex items-center text-sm font-medium ${variationColor}`}>
          {isPositive ? (
            <TrendingUp className="h-4 w-4 mr-1" />
          ) : isNeutral ? (
            <Minus className="h-4 w-4 mr-1" />
          ) : (
            <TrendingDown className="h-4 w-4 mr-1" />
          )}
          <span>{Math.abs(data.variation)}%</span>
        </div>
      </div>
    </div>
  );
}

export function KpiGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
      <KpiCard title="Casos Totais" data={mockKpis.totalCases} />
      <KpiCard title="Casos (Última Semana)" data={mockKpis.currentCases} />
      <KpiCard title="Hospitalizações Totais" data={mockKpis.totalHospitalizations} />
      <KpiCard title="Hospitalizações (Última Semana)" data={mockKpis.currentHospitalizations} />
      
      <KpiCard title="Óbitos" data={mockKpis.deaths} />
      <KpiCard title="Taxa de Incidência (por 100k)" data={mockKpis.incidenceRate} />
      <KpiCard title="Taxa de Prevalência" data={mockKpis.prevalenceRate} isPercentage />
      <KpiCard title="Taxa de Letalidade" data={mockKpis.lethalityRate} isPercentage />
    </div>
  );
}
