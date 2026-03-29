"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

// === DEFINIRE DATE (FULL) ===
interface Specialist {
  id: number;
  nume: string;
  slugCategorie: string;
  validat: boolean;
  experienta: number;
  locatie: string;
  rating: number;
  avatarIcon: string; 
  descriereScurta: string;
}

const bazaDeDateSpecialisti: Specialist[] = [
  { 
    id: 1, 
    nume: "Andrei Ionescu", 
    slugCategorie: "it", 
    validat: true, 
    experienta: 12, 
    locatie: "București", 
    rating: 4.9, 
    avatarIcon: "🧑‍💻", 
    descriereScurta: "Pasionat de cod și arhitectură software." 
  },
  { 
    id: 2, 
    nume: "Maria Enache", 
    slugCategorie: "business", 
    validat: true, 
    experienta: 8, 
    locatie: "Cluj-Napoca", 
    rating: 5.0, 
    avatarIcon: "👩‍💼", 
    descriereScurta: "Strateg marketing cu viziune globală." 
  },
  { 
    id: 3, 
    nume: "Robert Stan", 
    slugCategorie: "it", 
    validat: false, 
    experienta: 15, 
    locatie: "Timișoara", 
    rating: 4.8, 
    avatarIcon: "👨‍💻", 
    descriereScurta: "Expert Securitate Cibernetică." 
  },
  { 
    id: 4, 
    nume: "Elena Popa", 
    slugCategorie: "juridic", 
    validat: true, 
    experienta: 9, 
    locatie: "Iași", 
    rating: 4.7, 
    avatarIcon: "⚖️", 
    descriereScurta: "Avocat Drept Civil, soluții concrete." 
  },
  { 
    id: 5, 
    nume: "Mihai Vlad", 
    slugCategorie: "constructii", 
    validat: true, 
    experienta: 10, 
    locatie: "Brașov", 
    rating: 4.9, 
    avatarIcon: "🏗️", 
    descriereScurta: "Inginer Structurist, proiecte durabile." 
  }
];

export default function PaginaCategorie() {
  const params = useParams();
  const [slug, setSlug] = useState<string | null>(null);

  // Extragem slug-ul din URL în mod sigur
  useEffect(() => {
    if (params?.slug) {
      const currentSlug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
      setSlug(currentSlug);
    }
  }, [params]);

  // Filtrare specialiști
  const specialistiFiltrati = bazaDeDateSpecialisti.filter(
    (s) => s.slugCategorie === slug
  );

  const numeCategorieAfisat = slug ? (slug === 'it' ? 'IT' : slug.charAt(0).toUpperCase() + slug.slice(1)) : '';

  return (
    <main className="min-h-screen bg-white p-6 md:p-12 font-sans selection:bg-blue-600 selection:text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* NAVIGARE SUPERIOARĂ */}
        <Link 
          href="/" 
          className="text-blue-600 font-black text-[10px] uppercase tracking-[0.3em] mb-12 block italic hover:underline underline-offset-4 decoration-gray-200"
        >
          ← Revenire la toate diviziile
        </Link>

        {/* SECȚIUNE TITLU */}
        <div className="mb-20">
          <h1 className="text-7xl md:text-9xl font-black text-[#0a1128] tracking-tighter uppercase italic leading-[0.85]">
            Specialiști
          </h1>
          <div className="w-24 h-3 bg-blue-600 mt-6 mb-8"></div>
          
          {slug && (
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest italic flex items-center gap-2">
               Rezultate pentru divizia <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span> <span className="text-blue-600 underline underline-offset-4">{numeCategorieAfisat}</span>
            </p>
          )}
        </div>

        {/* GRIDUL CU SPECIALIȘTI */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {slug && specialistiFiltrati.length > 0 ? (
            specialistiFiltrati.map((expert) => (
              <div 
                key={expert.id} 
                className="border border-gray-100 rounded-[3.5rem] p-10 lg:p-12 shadow-sm hover:shadow-2xl transition-all duration-500 relative flex flex-col items-center group bg-white"
              >
                {/* ETICHETĂ VALIDARE */}
                {expert.validat && (
                  <div className="absolute top-10 right-10 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-blue-600 rounded-full"></span>
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest italic underline decoration-blue-100 underline-offset-4">Validat</span>
                  </div>
                )}

                {/* AVATAR PICTOGRAMĂ */}
                <div className="w-28 h-28 bg-gray-50 rounded-full mb-8 flex items-center justify-center text-5xl border border-gray-100 shadow-inner group-hover:scale-110 transition-transform duration-500">
                  {expert.avatarIcon}
                </div>

                {/* INFO IDENTITATE */}
                <h2 className="text-3xl font-black uppercase italic tracking-tighter text-[#0a1128] mb-1 text-center">
                  {expert.nume}
                </h2>
                <p className="text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                  Expertul de care ai nevoie.
                </p>
                <p className="text-xs font-medium italic text-gray-400 text-center mb-10 px-4">
                  "{expert.descriereScurta}"
                </p>

                <div className="w-full h-px bg-gray-100 mb-8"></div>

                {/* DETALII SPECIFICE ( PICTOGRAME ) */}
                <div className="w-full space-y-4 mb-12 text-[11px] font-black uppercase tracking-widest">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 italic flex items-center gap-2">⏳ Experiență</span>
                    <span className="text-[#0a1128]">{expert.experienta} ani</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 italic flex items-center gap-2">📍 Locație</span>
                    <span className="text-[#0a1128]">{expert.locatie}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300 italic flex items-center gap-2">⭐ Rating</span>
                    <span className="text-yellow-500 font-bold">★ {expert.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* BUTON CONTACT */}
                <button className="w-full bg-[#0a1128] text-white py-6 rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] hover:bg-blue-600 transition-all duration-300 shadow-xl group/btn flex items-center justify-center gap-2">
                   Vezi Profil <span className="inline-block group-hover/btn:translate-x-2 transition-transform duration-300">→</span>
                </button>
              </div>
            ))
          ) : (
            /* ECRAN GOL / LOADING */
            <div className="col-span-full py-24 text-center border-2 border-dashed border-gray-100 rounded-[4rem] bg-gray-50 flex flex-col items-center">
              <span className="text-7xl mb-10 animate-pulse">🔎</span>
              <p className="text-gray-400 italic text-xl font-medium mb-8 max-w-[400px]">
                {slug ? `Căutăm experți verificați pentru divizia "${numeCategorieAfisat}"...` : "Se identifică divizia..."}
              </p>
              <Link href="/" className="inline-block bg-blue-600 text-white px-10 py-5 rounded-full font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-transform duration-300 shadow-lg">
                ← Înapoi la selecție
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}