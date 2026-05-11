"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Bell, FileText, LayoutDashboard } from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Visão Executiva", href: "/", icon: LayoutDashboard },
    { name: "Alertas", href: "/alertas", icon: Bell },
    { name: "Relatórios", href: "/relatorios", icon: FileText },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 min-h-screen flex flex-col shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-slate-200">
        <div className="bg-blue-600 p-1.5 rounded-lg mr-3">
          <Activity className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-900 leading-tight">Epiradar</h1>
          <p className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">São Carlos</p>
        </div>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                isActive 
                  ? "bg-slate-800 text-white" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
