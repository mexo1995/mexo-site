"use client";

import { useState } from "react";
import Link from "next/link";

const recenziiData = [
  { id: 1, autor: "Marian D.", data: "12 Martie 2026", text: "Expertul de care ai nevoie! Foarte profesionist. Mi-a explicat tot procesul pe înțelesul meu.", nota: 5, verificat: true },
  { id: 2, autor: "Ioana S.", data: "5 Februarie 2026", text: "Prompt și corect. Recomand cu încredere pentru orice speță civilă.", nota: 4, verificat: true },
];

export default function Profil() {
  const [esteDeschis, setEsteDeschis] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 bg-gray-50 min-h-screen relative">
      
      {/* BUTON INAPOI */}
      <Link href="/" className="text-blue-600 font-black text-xs uppercase tracking-widest mb-8 inline-block hover:underline">
        ← Înapoi la căutare
      </Link>

      {/* HEADER PROFIL */}
      <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-10 items-center relative overflow-hidden">
        <div className="w-40 h-40 bg-blue-100 rounded-[2.5rem] flex items-center justify-center text-7xl shadow-inner text-gray-700 font-black">
          👤
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <h1 className="text-4xl font-black text-gray-900 leading-none tracking-tighter uppercase">Andrei Ionescu</h1>
            <span className="bg-green-100 text-green-700 text-[10px] font-black uppercase px-4 py-2 rounded-full border border-green-200">
              Expert Verificat ✓
            </span>
          </div>
          <p className="text-sm text-blue-600 mt-2 font-black uppercase tracking-widest italic">Avocat Drept Civil</p>
          
          <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-8">
            <div className="text-center">
              <span className="block text-2xl font-black text-gray-900 tracking-tighter">4.9</span>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Rating Mediu</span>
            </div>
            <div className="text-center border-x border-gray-100 px-8 font-black">
              <span className="block text-2xl text-gray-900 tracking-tighter">124</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-tighter">Proiecte</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-black text-green-500 tracking-tighter">98%</span>
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Succes</span>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setEsteDeschis(true)}
          className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-black hover:bg-blue-700 transition shadow-xl uppercase tracking-widest text-sm"
        >
          Contactează
        </button>
      </div>

      {/* DETALII SI RECENZII */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-12">
        <div className="lg:col-span-2 space-y-10">
          
          {/* DESPRE EXPERT */}
          <section className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-black mb-6 uppercase tracking-tighter italic border-l-4 border-blue-600 pl-4">Despre Expert</h2>
            <p className="text-gray-600 leading-relaxed text-lg font-medium italic">
              "Cu o experiență de peste 10 ani în barou, ofer consultanță juridică personalizată. 
              Mă asigur că fiecare client înțelege pașii legali și primește expertul de care are nevoie."
            </p>
          </section>

          {/* RECENZII */}
          <section className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tighter italic border-l-4 border-blue-600 pl-4">Ce spun clienții</h2>
            <div className="space-y-10">
              {recenziiData.map((r) => (
                <div key={r.id} className="border-b border-gray-50 pb-8 last:border-0">
                  <div className="flex justify-between items-center mb-4 font-black">
                    <span className="text-gray-900 text-lg uppercase tracking-tight">{r.autor}</span>
                    <span className="text-blue-600 text-xl">{"★".repeat(r.nota)}</span>
                  </div>
                  <p className="text-gray-500 font-medium italic mb-4 leading-relaxed text-lg">"{r.text}"</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{r.data}</span>
                    {r.verificat && (
                       <span className="text-[9px] font-black text-green-600 uppercase tracking-widest flex items-center gap-1">
                         <span className="w-4 h-4 bg-green-100 rounded-full flex items-center justify-center text-[8px]">✓</span> 
                         Serviciu Verificat
                       </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* COLOANA DREAPTA - TRUST SCORE & METODOLOGIE */}
        <div className="space-y-10">
          <div className="bg-gray-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-blue-400 mb-6 italic">Trust Score</h3>
            <div className="text-7xl font-black text-white mb-4 tracking-tighter">9.8</div>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              Verificat manual pe baza a 12 criterii de performanță conform metodologiei noastre.
            </p>
            <div className="mt-8 pt-8 border-t border-white/10">
               <Link href="/metodologie" className="text-blue-400 font-black text-[10px] uppercase tracking-widest hover:text-white transition">
                 Vezi Metodologia Noastră →
               </Link>
            </div>
          </div>

          <div className="bg-blue-600 p-10 rounded-[3rem] text-white shadow-xl">
            <h4 className="font-black uppercase text-xs tracking-widest mb-4">Garanția TrustBridge</h4>
            <p className="text-sm font-medium italic opacity-90 leading-relaxed">
              Dacă expertul nu răspunde în 24h, îți recomandăm gratuit un alt specialist verificat.
            </p>
          </div>
        </div>
      </div>

      {/* --- MODAL (POP-UP) CONTACT - PĂSTRAT EXACT CA ÎNAINTE --- */}
      {esteDeschis && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[3rem] p-10 shadow-2xl animate-in fade-in zoom-in duration-300 relative overflow-hidden">
            
            <button 
              onClick={() => setEsteDeschis(false)}
              className="absolute top-6 right-8 text-gray-400 hover:text-gray-900 font-black text-2xl"
            >
              ✕
            </button>

            <h2 className="text-3xl font-black text-gray-900 mb-1 tracking-tighter uppercase pr-16">
              Contactează Expertul
            </h2>
            <p className="text-gray-400 font-bold mb-8 text-xs uppercase tracking-widest">Andrei Ionescu - București</p>

            {/* OPȚIUNEA 1: TELEFON */}
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 mb-8 flex items-center justify-between group cursor-pointer hover:bg-blue-100 transition">
              <div>
                <span className="block text-[10px] font-black text-blue-400 uppercase mb-1">Sună Direct</span>
                <span className="text-xl font-black text-blue-700 tracking-tight">+40 722 000 000</span>
              </div>
              <div className="text-3xl grayscale group-hover:grayscale-0 transition">📞</div>
            </div>

            <div className="relative flex py-5 items-center">
                <div className="flex-grow border-t border-gray-100"></div>
                <span className="flex-shrink mx-4 text-gray-300 font-black text-[10px] uppercase tracking-widest">sau trimite mesaj</span>
                <div className="flex-grow border-t border-gray-100"></div>
            </div>

            {/* OPȚIUNEA 2: FORMULAR */}
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase mb-2 ml-1">Numele tău</label>
                <input type="text" className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 font-bold outline-none focus:ring-2 focus:ring-blue-100 transition" placeholder="Ex: Popescu Ion" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase mb-2 ml-1">Mesajul tău</label>
                <textarea rows={3} className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 font-bold outline-none focus:ring-2 focus:ring-blue-100 transition" placeholder="Vreau o programare pentru..."></textarea>
              </div>
              <button 
                onClick={() => { alert("Mesaj trimis pe platformă!"); setEsteDeschis(false); }}
                className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl hover:bg-black transition-all"
              >
                Trimite pe platformă
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}