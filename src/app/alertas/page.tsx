"use client";

import { AlertPanel } from "@/components/Alerts/AlertPanel";

export default function AlertasPage() {
  return (
    <div className="max-w-7xl mx-auto px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Central de Alertas</h1>
        <p className="text-slate-500 mt-1">Acompanhe as notificações críticas e surtos identificados na rede.</p>
      </div>
      
      <AlertPanel />
    </div>
  );
}
