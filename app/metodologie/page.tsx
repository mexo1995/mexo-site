"use client";

import Link from "next/link";

export default function Metodologie() {
  const pasi = [
    {
      titlu: "Validarea Identității",
      descriere: "Verificăm documentele oficiale ale expertului pentru a ne asigura că persoana din spatele profilului este reală.",
      icon: "🆔"
    },
    {
      titlu: "Certificări și Diplome",
      descriere: "Fiecare diplomă sau autorizație este verificată direct la instituțiile emitente pentru a confirma competența.",
      icon: "📜"
    },
    {
      titlu: "Istoric de Performanță",
      descriere: "Analizăm proiectele anterioare și contactăm prin sondaj clienți vechi pentru a confirma calitatea lucrărilor.",
      icon: "📈"
    },
    {
      titlu: "Interviul Direct",
      descriere: "Echipa noastră discută personal cu expertul pentru a evalua profesionalismul și modul de comunicare.",
      icon: "💬"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-24 bg-gray-50 min-h-screen">
      
      {/* HEADER PAGINĂ */}
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight leading-tight uppercase">
          Procesul de <span className="text-blue-600">Verificare.</span>
        </h1>
        <p className="mt-8 text-xl text-gray-500 font-medium italic max-w-3xl mx-auto">
          "Expertul de care ai nevoie nu este ales la întâmplare. Aplicăm cel mai riguros standard de selecție din România."
        </p>
      </div>

      {/* GRID PAȘI */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {pasi.map((pas, index) => (
          <div key={index} className="bg-white p-12 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
            <div className="text-6xl mb-8 group-hover:scale-110 transition-transform duration-500">{pas.icon}</div>
            <h3 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-tighter">
              {index + 1}. {pas.titlu}
            </h3>
            <p className="text-gray-500 leading-relaxed font-medium text-lg italic">
              {pas.descriere}
            </p>
          </div>
        ))}
      </div>

      {/* SECȚIUNEA GARANȚIE */}
      <div className="mt-24 bg-gray-900 text-white rounded-[4rem] p-16 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 opacity-10 rounded-full -mr-32 -mt-32"></div>
        <h2 className="text-3xl font-black uppercase tracking-widest mb-6">Garanția TrustBridge</h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
          Dacă un expert verificat de noi nu respectă standardele promise, TrustBridge îți oferă asistență gratuită pentru medierea conflictului.
        </p>
        <div className="mt-12">
          <Link href="/" className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-black hover:bg-blue-700 transition uppercase tracking-widest text-sm inline-block shadow-2xl">
            Găsește acum un expert
          </Link>
        </div>
      </div>

    </div>
  );
}