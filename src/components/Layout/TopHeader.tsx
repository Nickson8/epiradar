import { Calendar, MapPin, Activity, Download, Bell } from "lucide-react";

export function TopHeader() {
  return (
    <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 sticky top-0 z-50">
      <div className="flex items-center gap-4 overflow-x-auto">
        <span className="text-xs font-bold text-slate-400 tracking-wider">FILTROS:</span>
        
        <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-md border border-slate-200 shrink-0">
          <Calendar className="h-4 w-4 text-slate-400" />
          <select className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer">
            <option>Ano 2026</option>
            <option>Ano 2025</option>
            <option>Ano 2024</option>
          </select>
        </div>

        <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-md border border-slate-200 shrink-0">
          <Activity className="h-4 w-4 text-slate-400" />
          <select className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer">
            <option>Dengue</option>
            <option>Zika</option>
            <option>Chikungunya</option>
            <option>Influenza</option>
            <option>COVID-19</option>
          </select>
        </div>

        <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-md border border-slate-200 shrink-0">
          <MapPin className="h-4 w-4 text-slate-400" />
          <select className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer">
            <option>Todas as Unidades/Bairros</option>
            <option>Distrito 1</option>
            <option>Distrito 2</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
          <Download className="h-4 w-4" />
          Exportar
        </button>
        <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
}
