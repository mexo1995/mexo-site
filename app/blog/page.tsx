"use client";

import Link from "next/link";

// ... (articolele rămân aceleași)

export default function Blog() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-24 bg-gray-50 min-h-screen">
      
      {/* HEADER BLOG */}
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter uppercase leading-none">
          Ghidul <span className="text-blue-600">Expertului.</span>
        </h1>
        <p className="mt-8 text-xl text-gray-500 font-medium italic max-w-2xl mx-auto italic">
          "Expertul de care ai nevoie este doar la un articol distanță."
        </p>
      </div>

      {/* GRID ARTICOLE (Același ca înainte) */}
      {/* ... (codul grid-ului) */}

      {/* SECȚIUNE NEWSLETTER (Buton și Input Lățit) */}
      <div className="mt-24 bg-blue-600 rounded-[4rem] p-16 text-center text-white shadow-2xl">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl md:text-4xl font-black uppercase tracking-widest mb-4">Primește sfaturi direct pe mail</h3>
          <p className="text-blue-100 font-medium mb-12 italic text-lg">Ghiduri utile pentru a găsi expertul de care ai nevoie.</p>
          
          <div className="max-w-2xl mx-auto flex flex-col md:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Adresa ta de email..." 
              className="flex-[2] bg-white/10 border border-white/20 rounded-2xl px-8 py-5 font-bold outline-none placeholder:text-white/50 focus:bg-white/20 transition text-lg"
            />
            <button className="flex-1 bg-white text-blue-600 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-gray-100 transition shadow-lg whitespace-nowrap">
              ABONEAZĂ-TE ACUM
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}