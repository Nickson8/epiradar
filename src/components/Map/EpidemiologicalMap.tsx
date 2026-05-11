"use client";

import { useState, useEffect } from "react";
import { MapContainer, TileLayer, useMap, CircleMarker, Tooltip as LeafletTooltip } from "react-leaflet";
import L from "leaflet";
import "leaflet.heat";
import mockHeatmap from "@/data/mockHeatmap.json";
import mockHealthUnits from "@/data/mockHealthUnits.json";

function HeatmapLayer() {
  const map = useMap();

  useEffect(() => {
    // @ts-ignore - leaflet.heat adds this method
    const heat = L.heatLayer(mockHeatmap as [number, number, number][], {
      radius: 25,
      blur: 15,
      maxZoom: 15,
      max: 1.0,
      gradient: {
        0.4: "blue",
        0.6: "cyan",
        0.7: "lime",
        0.8: "yellow",
        1.0: "red"
      }
    }).addTo(map);

    return () => {
      map.removeLayer(heat);
    };
  }, [map]);

  return null;
}

type ViewMode = "residence" | "health_units";

export default function EpidemiologicalMap() {
  const [viewMode, setViewMode] = useState<ViewMode>("residence");

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm flex flex-col h-[500px]">
      <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:justify-between sm:items-center bg-slate-50 gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Dispersão Territorial</h2>
          <p className="text-xs text-slate-500">São Carlos (SP)</p>
        </div>
        
        {/* Toggle Menu */}
        <div className="flex bg-slate-200 p-1 rounded-lg">
          <button
            onClick={() => setViewMode("residence")}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
              viewMode === "residence"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-800"
            }`}
          >
            Por Residência (Calor)
          </button>
          <button
            onClick={() => setViewMode("health_units")}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
              viewMode === "health_units"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-800"
            }`}
          >
            Por Unidade de Saúde
          </button>
        </div>
      </div>
      <div className="flex-1 relative z-0">
        <MapContainer 
          center={[-22.0154, -47.8911]} 
          zoom={13} 
          style={{ height: "100%", width: "100%", zIndex: 0 }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          />
          
          {viewMode === "residence" && <HeatmapLayer />}

          {viewMode === "health_units" && mockHealthUnits.map((unit, index) => {
            // Regra simples de cor baseada no volume de casos
            let color = "#3b82f6"; // Azul (Baixo)
            if (unit.cases > 300) color = "#ef4444"; // Vermelho (Crítico)
            else if (unit.cases > 100) color = "#f59e0b"; // Amarelo (Alerta)

            return (
              <CircleMarker 
                key={index}
                center={[unit.lat, unit.lng]}
                radius={Math.max(8, Math.min(unit.cases / 10, 30))} // Raio responsivo ao volume
                pathOptions={{
                  fillColor: color,
                  fillOpacity: 0.8,
                  color: "#ffffff",
                  weight: 2
                }}
              >
                <LeafletTooltip direction="top" offset={[0, -10]} opacity={1}>
                  <div className="text-center p-1">
                    <p className="font-bold text-slate-800">{unit.name}</p>
                    <p className="text-sm text-slate-600">Casos notificados: <strong>{unit.cases}</strong></p>
                  </div>
                </LeafletTooltip>
              </CircleMarker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}
