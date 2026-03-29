"use client";

import { useState } from "react";
import Link from "next/link";

// Mock Data - Profesioniști Recomandați
const profesionisti = [
  { id: 1, nume: "Andrei Ionescu", profesie: "Avocat Drept Civil", rating: 4.9, oras: "București", imagine: "👤", verificat: true },
  { id: 2, nume: "Marius Radu", profesie: "Instalator Sanitar", rating: 4.8, oras: "Cluj-Napoca", imagine: "🛠️", verificat: true },
  { id: 3, nume: "Elena Popescu", profesie: "Designer Interior", rating: 5.0, oras: "Brașov", imagine: "🎨", verificat: false }
];

// Date pentru Categorii (Slug-ul trebuie să coincidă cu cheile din pagina de categorie)
const categorii = [
  { id: 1, nume: "Juridic", slug: "juridic", icon: "⚖️", descriere: "Avocați, Notari, Consilieri" },
  { id: 2, nume: "Construcții", slug: "constructii", icon: "🏗️", descriere: "Meșteri, Ingineri, Arhitecți" },
  { id: 3, nume: "Servicii IT", slug: "it", icon: "💻", descriere: "Programatori, Tehnicieni" },
  { id: 4, nume: "Sănătate", slug: "sanatate", icon: "🩺", descriere: "Medici, Terapeuți, Asistenți" }
];

export default function Home() {
  const [cautare, setCautare] = useState("");

  const rezultate = profesionisti.filter((pro) =>
    pro.nume.toLowerCase().includes(cautare.toLowerCase()) ||
    pro.profesie.toLowerCase().includes(cautare.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center pt-24 pb-20 px-4 bg-gray-50 min-h-screen">
      
      {/* HEADER PRINCIPAL */}
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tight leading-tight uppercase">
          Găsește expertul de care <span className="text-blue-600">ai nevoie.</span>
        </h1>
        <p className="mt-6 text-xl text-gray-500 font-medium italic max-w-2xl mx-auto leading-relaxed">
          "Conectăm cetățenii cu profesioniști verificați riguros, pentru servicii sigure și de calitate."
        </p>
      </div>

      {/* BARA DE CĂUTARE */}
      <div className="w-full max-w-4xl bg-white p-2 rounded-2xl shadow-2xl border border-gray-100 flex flex-col md:flex-row items-center gap-2 mb-16">
        <div className="flex-1 w-full flex items-center px-4 py-3 bg-gray-50 rounded-xl transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100">
          <span className="text-gray-400 mr-2 text-xl font-black italic">Q</span>
          <input 
            type="text" 
            placeholder="Ce serviciu cauți? (ex: Avocat, Instalator)" 
            className="bg-transparent border-none outline-none w-full text-gray-700 font-bold placeholder:text-gray-400"
            value={cautare}
            onChange={(e) => setCautare(e.target.value)}
          />
        </div>
        
        <div className="flex-1 w-full flex items-center px-4 py-3 bg-gray-50 rounded-xl">
          <span className="text-blue-600 mr-2 text-xl font-black">L</span>
          <input 
            type="text" 
            placeholder="Orașul tău..." 
            className="bg-transparent border-none outline-none w-full text-gray-700 font-bold placeholder:text-gray-400"
          />
        </div>

        <button className="w-full md:w-auto px-10 py-4 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition transform hover:scale-[1.02] shadow-lg">
          CAUTĂ
        </button>
      </div>

      {/* --- SECȚIUNEA CATEGORII VIZUALE (ACUM CLICABILE) --- */}
      <div className="w-full max-w-6xl px-2 mb-24">
        <div className="flex justify-between items-center mb-10 border-l-4 border-blue-600 pl-4">
          <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Explorează Categorii</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categorii.map((cat) => (
            <Link href={`/categorie/${cat.slug}`} key={cat.id} className="group">
              <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-500 text-center h-full flex flex-col items-center">
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-500">{cat.icon}</div>
                <h3 className="text-xl font-black text-gray-900 mb-2 uppercase tracking-tighter group-hover:text-blue-600 transition-colors">
                  {cat.nume}
                </h3>
                <p className="text-gray-400 text-[10px] font-black leading-tight uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
                  {cat.descriere}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* REZULTATE DINAMICE */}
      <div className="w-full max-w-6xl px-2 mb-24">
        <div className="flex justify-between items-center mb-10 border-l-4 border-blue-600 pl-4 font-black text-gray-900 uppercase tracking-tighter text-2xl">
          <h2>{cautare === "" ? "Profesioniști Recomandați" : "Rezultate pentru: " + cautare}</h2>
        </div>
        
        {rezultate.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {rezultate.map((pro) => (
              <Link href="/profil" key={pro.id} className="group">
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500 relative">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-5xl group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner">
                      {pro.imagine}
                    </div>
                    {pro.verificat && (
                      <span className="bg-green-100 text-green-600 text-[10px] font-black uppercase px-3 py-1.5 rounded-full border border-green-200 flex items-center gap-1">
                        Verificat ✓
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-black text-gray-900 leading-none group-hover:text-blue-600 transition-colors">
                    {pro.nume}
                  </h3>
                  <p className="text-blue-600 font-black text-sm uppercase mt-2 tracking-widest">
                    {pro.profesie}
                  </p>
                  
                  <div className="mt-8 flex items-center justify-between border-t border-gray-50 pt-6 font-black">
                    <div>
                      <span className="block text-[10px] text-gray-400 uppercase tracking-tighter mb-1">Rating</span>
                      <span className="text-gray-900 text-lg">★ {pro.rating.toFixed(1)}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] text-gray-400 uppercase tracking-tighter mb-1">Locație</span>
                      <span className="text-gray-700">{pro.oras}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
            <p className="text-2xl font-black text-gray-400 uppercase tracking-tight">Niciun expert găsit</p>
          </div>
        )}
      </div>

      {/* BUTON DE ACȚIUNE FINALĂ */}
      <div className="mt-12">
        <Link href="/inregistrare-expert" className="bg-gray-900 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-black transition-all shadow-xl">
          Ești expert? Alătură-te platformei
        </Link>
      </div>

    </div>
  );
}