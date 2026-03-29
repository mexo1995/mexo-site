"use client";

import Link from "next/link";

// Definim categoriile tale exact cum sunt în rute
const divizii = [
  { id: "it", nume: "Tehnologie & IT", icon: "💻", descriere: "Software, Securitate și Infrastructură", culoare: "bg-blue-600" },
  { id: "juridic", nume: "Juridic & Legal", icon: "⚖️", descriere: "Avocați și Consultanți Legali", culoare: "bg-slate-800" },
  { id: "business", nume: "Business & Marketing", icon: "📈", descriere: "Strategie, Vânzări și Promovare", culoare: "bg-indigo-600" },
  { id: "constructii", nume: "Construcții & Arhitectură", icon: "🏗️", descriere: "Inginerie și Design Structural", culoare: "bg-orange-500" },
];

export default function PaginaToateCategoriile() {
  return (
    <main className="min-h-screen bg-white p-6 md:p-12 font-sans selection:bg-blue-600 selection:text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER */}
        <Link 
          href="/" 
          className="text-blue-600 font-black text-[10px] uppercase tracking-[0.3em] mb-12 block italic hover:underline underline-offset-4"
        >
          ← Revenire la Acasă
        </Link>

        {/* TITLU DINAMIC */}
        <div className="mb-20">
          <h1 className="text-7xl md:text-9xl font-black text-[#0a1128] tracking-tighter uppercase italic leading-[0.85]">
            Domenii
          </h1>
          <div className="w-24 h-3 bg-blue-600 mt-6 mb-8"></div>
          <p className="text-xs font-black text-gray-400 uppercase tracking-widest italic">
            Selectează domeniul în care cauți <span className="text-blue-600">expertul de care ai nevoie.</span>
          </p>
        </div>

        {/* GRID CATEGORII */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {divizii.map((divizie) => (
            <Link 
              key={divizie.id} 
              href={`/categorii/${divizie.id}`}
              className="group relative border border-gray-100 rounded-[3rem] p-10 flex items-center gap-8 hover:shadow-2xl transition-all duration-500 bg-white hover:border-blue-50"
            >
              {/* ICON */}
              <div className={`w-24 h-24 ${divizie.culoare} rounded-full flex items-center justify-center text-4xl shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                {divizie.icon}
              </div>

              {/* TEXT */}
              <div className="flex-1">
                <h2 className="text-3xl font-black uppercase italic tracking-tighter text-[#0a1128] group-hover:text-blue-600 transition-colors">
                  {divizie.nume}
                </h2>
                <p className="text-gray-400 text-[11px] font-bold uppercase tracking-widest mt-2">
                  {divizie.descriere}
                </p>
              </div>

              {/* SĂGEATĂ DECORATIVĂ */}
              <div className="text-gray-200 text-4xl font-light group-hover:text-blue-600 group-hover:translate-x-2 transition-all">
                →
              </div>
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}