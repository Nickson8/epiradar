import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Epiradar | São Carlos",
  description: "Painel Epidemiológico Integrado de São Carlos (SP)",
};

import { Sidebar } from "@/components/Layout/Sidebar";
import { TopHeader } from "@/components/Layout/TopHeader";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex bg-slate-50" suppressHydrationWarning>
        <Sidebar />
        <div className="flex-1 flex flex-col min-h-screen min-w-0">
          <TopHeader />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
