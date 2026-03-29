"use client";

import { useState } from "react";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-gray-50 font-sans selection:bg-blue-600 selection:text-white">
      <div className="w-full max-w-lg">
        
        <div className="text-center mb-12">
          <Link href="/" className="text-3xl font-black tracking-tighter uppercase italic inline-block mb-8">
            TRUST<span className="text-blue-600">BRIDGE</span>
          </Link>
          <h1 className="text-4xl font-black text-gray-900 uppercase tracking-tighter italic leading-none">
            Acces <span className="text-blue-600 text-5xl">Cont.</span>
          </h1>
          <p className="mt-4 text-gray-400 font-bold italic uppercase tracking-widest text-[10px]">
            Expertul de care ai nevoie te așteaptă.
          </p>
        </div>

        <div className="bg-white p-10 md:p-16 rounded-[4rem] border border-gray-100 shadow-2xl">
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-6">
              <div className="font-black uppercase tracking-widest text-[10px]">
                <label className="block text-gray-400 mb-3 ml-1">Email Utilizator</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-50 transition-all text-gray-900" 
                  placeholder="EX: CONTACT@DOMENIU.RO" 
                />
              </div>

              <div className="font-black uppercase tracking-widest text-[10px]">
                <div className="flex justify-between mb-3 ml-1">
                  <label className="text-gray-400">Parolă</label>
                  <Link href="/recuperare" className="text-blue-600 hover:text-blue-800 transition">Ai uitat-o?</Link>
                </div>
                <input 
                  type="password" 
                  value={parola}
                  onChange={(e) => setParola(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-5 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-50 transition-all text-gray-900" 
                  placeholder="••••••••" 
                />
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white py-7 rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs shadow-2xl hover:bg-blue-700 hover:-translate-y-1 active:scale-95 transition-all">
              Autentificare Securizată
            </button>

            <div className="text-center pt-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic">
                Nu ai cont? <Link href="/inregistrare-expert" className="text-blue-600 hover:underline ml-1">Înregistrează-te ca Expert</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}