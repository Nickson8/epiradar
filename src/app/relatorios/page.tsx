"use client";

import { useState } from "react";
import { FileText, Mail, Clock, CheckCircle } from "lucide-react";

export default function RelatoriosPage() {
  const [selectedReport, setSelectedReport] = useState("boletim_semanal");
  const [periodicity, setPeriodicity] = useState("semanal");
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(email) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Relatórios e Exportações</h1>
        <p className="text-slate-500 mt-1">Configure o envio automatizado de relatórios epidemiológicos.</p>
      </div>
      
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-2 flex items-center gap-2">
              <FileText className="h-4 w-4 text-slate-500" />
              1. Selecione o Relatório Padrão
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label className={`border rounded-lg p-4 cursor-pointer transition-colors ${selectedReport === 'boletim_semanal' ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}>
                <input type="radio" name="report" value="boletim_semanal" checked={selectedReport === 'boletim_semanal'} onChange={(e) => setSelectedReport(e.target.value)} className="hidden" />
                <h3 className="font-medium text-slate-900">Boletim Epidemiológico</h3>
                <p className="text-xs text-slate-500 mt-1">Resumo de casos, óbitos e mapas de calor.</p>
              </label>
              <label className={`border rounded-lg p-4 cursor-pointer transition-colors ${selectedReport === 'ocupacao_leitos' ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}>
                <input type="radio" name="report" value="ocupacao_leitos" checked={selectedReport === 'ocupacao_leitos'} onChange={(e) => setSelectedReport(e.target.value)} className="hidden" />
                <h3 className="font-medium text-slate-900">Ocupação Hospitalar</h3>
                <p className="text-xs text-slate-500 mt-1">Focado em internações e capacidade da rede.</p>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-2 flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-500" />
              2. Periodicidade de Envio
            </label>
            <select 
              value={periodicity} 
              onChange={(e) => setPeriodicity(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              <option value="diario">Diário (8h00)</option>
              <option value="semanal">Semanal (Toda Segunda-feira)</option>
              <option value="mensal">Mensal (Dia 1º do mês)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-800 mb-2 flex items-center gap-2">
              <Mail className="h-4 w-4 text-slate-500" />
              3. E-mail de Recebimento
            </label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.email@saocarlos.sp.gov.br"
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none focus:border-blue-500"
            />
          </div>

          <div className="pt-2">
            <button 
              type="submit" 
              className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {success ? <CheckCircle className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
              {success ? "Configuração Salva!" : "Assinar Relatório"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
