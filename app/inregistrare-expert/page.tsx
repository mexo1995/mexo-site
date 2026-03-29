"use client";

import { useState, useEffect, useRef } from "react";

export default function InregistrareExpert() {
  const [esteDeschis, setEsteDeschis] = useState(false);
  const [selectie, setSelectie] = useState("Alege specializarea exactă");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // LOGICA CLICK OUTSIDE
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setEsteDeschis(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const grupuriExpertiza = [
    {
      categorie: "Servicii Profesionale",
      optiuni: ["Consultant Business", "Expert Contabil", "Specialist Marketing", "Manager Proiect"]
    },
    {
      categorie: "Tehnologie & Digital",
      optiuni: ["Software Developer", "UX/UI Designer", "Data Analyst", "Cybersecurity Expert"]
    },
    {
      categorie: "Construcții & Design",
      optiuni: ["Arhitect", "Inginer Civil", "Designer Interior", "Manager Șantier"]
    },
    {
      categorie: "Legal & Administrativ",
      optiuni: ["Avocat", "Notar Public", "Consilier Juridic", "Traducător Autorizat"]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-20 bg-gray-50 min-h-screen font-sans selection:bg-blue-600 selection:text-white">
      
      <div className="max-w-3xl mb-16">
        <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.3em] mb-4 block italic">Partner Network</span>
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter uppercase leading-[0.9]">
          Alătură-te <span className="text-blue-600">Platformei.</span>
        </h1>
        <p className="mt-10 text-xl text-gray-400 font-medium italic leading-relaxed">
          "Ești expertul de care ai nevoie pentru clienții noștri? Înregistrează-ți profilul și devino parte dintr-o rețea de profesioniști verificați."
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        
        {/* COLOANA INFO MODIFICATĂ CONFORM CERINȚEI */}
        <div className="lg:col-span-1 italic font-medium">
          <div className="bg-gray-900 p-12 rounded-[3.5rem] shadow-2xl text-white sticky top-32">
            <h3 className="text-xl font-black uppercase tracking-tight mb-8 border-l-4 border-blue-600 pl-5 italic">Verificare Profil</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-8">
              Fiecare cerere este analizată individual pentru a asigura o comunitate de înaltă calitate. Validăm experiența și portofoliul pentru orice domeniu de activitate.
            </p>
            <div className="pt-6 border-t border-gray-800">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 block mb-2">Timp de răspuns</span>
              <span className="text-2xl font-black text-blue-400 uppercase tracking-tighter italic">48 ORE</span>
            </div>
          </div>
        </div>

        {/* FORMULARUL */}
        <div className="lg:col-span-2 font-black uppercase tracking-widest text-[10px]">
          <div className="bg-white p-10 md:p-16 rounded-[4rem] border border-gray-100 shadow-xl">
            <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
              
              <div className="space-y-10">
                <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter italic border-b border-gray-50 pb-6 normal-case tracking-normal">Informații Cont</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <label className="block text-gray-400 mb-4 ml-1">Nume și Prenume</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-50 transition-all text-gray-900 uppercase" placeholder="EX: ANDREI IONESCU" />
                  </div>
                  
                  {/* DROPDOWN IERARHIC */}
                  <div className="relative" ref={dropdownRef}>
                    <label className="block text-gray-400 mb-4 ml-1">Domeniu Activitate</label>
                    <div 
                      onClick={() => setEsteDeschis(!esteDeschis)}
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 text-sm font-black text-gray-900 cursor-pointer flex justify-between items-center hover:bg-white hover:border-blue-200 transition-all shadow-sm"
                    >
                      <span className={selectie.includes("Alege") ? "text-gray-400" : "text-blue-600"}>{selectie}</span>
                      <span className={`text-[8px] transition-transform duration-300 ${esteDeschis ? 'rotate-180' : ''}`}>▼</span>
                    </div>

                    {esteDeschis && (
                      <div className="absolute top-[115%] left-0 w-full bg-white border border-gray-200 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-50 overflow-hidden">
                        <div className="max-h-[350px] overflow-y-auto p-4 scrollbar-thin">
                          {grupuriExpertiza.map((grup, idx) => (
                            <div key={idx} className="mb-6 last:mb-2">
                              {/* TITLU GRUP NESELECTABIL */}
                              <div className="px-5 py-3 text-[11px] font-black text-gray-900 bg-gray-50 rounded-xl mb-3 tracking-[0.15em] border-l-4 border-blue-600 uppercase italic cursor-default">
                                {grup.categorie}
                              </div>
                              {/* OPTIUNI SELECTABILE */}
                              <div className="space-y-1">
                                {grup.optiuni.map((optiune) => (
                                  <div 
                                    key={optiune}
                                    onClick={() => {
                                      setSelectie(optiune);
                                      setEsteDeschis(false);
                                    }}
                                    className="px-6 py-3 hover:bg-blue-50 hover:text-blue-600 cursor-pointer rounded-xl transition-all text-[11px] font-bold text-gray-400 normal-case italic"
                                  >
                                    {optiune}
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <label className="block text-gray-400 mb-4 ml-1">Email Business</label>
                    <input type="email" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-50 transition-all uppercase" placeholder="HELLO@EXPERT.RO" />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-4 ml-1">Link Portofoliu / LinkedIn</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-50 transition-all uppercase" placeholder="HTTPS://WWW.LINKEDIN.COM/..." />
                  </div>
                </div>
              </div>

              <button className="w-full bg-blue-600 text-white py-8 rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs shadow-2xl hover:bg-blue-700 hover:-translate-y-1 active:scale-95 transition-all">
                Trimite cererea de înregistrare →
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}