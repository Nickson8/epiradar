import { AlertTriangle, AlertCircle, Info } from "lucide-react";
import mockAlerts from "@/data/mockAlerts.json";

export function AlertPanel() {
  if (!mockAlerts || mockAlerts.length === 0) return null;

  return (
    <div className="flex flex-col gap-3 my-6">
      <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
        <Bell className="h-5 w-5 text-slate-500" /> Alertas Ativos
      </h2>
      <div className="grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {mockAlerts.map((alert) => {
          let Icon = Info;
          let colorClass = "bg-blue-50 border-blue-200 text-blue-800";
          let iconColor = "text-blue-500";

          if (alert.severity === "critical") {
            Icon = AlertTriangle;
            colorClass = "bg-red-50 border-red-200 text-red-800";
            iconColor = "text-red-500";
          } else if (alert.severity === "warning") {
            Icon = AlertCircle;
            colorClass = "bg-amber-50 border-amber-200 text-amber-800";
            iconColor = "text-amber-500";
          }

          return (
            <div
              key={alert.id}
              className={`flex items-start gap-3 p-4 rounded-lg border ${colorClass} shadow-sm transition-all hover:shadow-md`}
            >
              <Icon className={`h-5 w-5 mt-0.5 shrink-0 ${iconColor}`} />
              <div className="flex-1">
                <p className="text-sm font-medium leading-relaxed">{alert.message}</p>
                <span className="text-xs opacity-75 mt-2 block font-medium">
                  {new Date(alert.date).toLocaleDateString("pt-BR")}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Just importing Bell here so it's not missed
import { Bell } from "lucide-react";
