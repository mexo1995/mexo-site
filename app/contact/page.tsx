"use client";

export default function ContactPlatforma() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-20 bg-gray-50 min-h-screen">
      
      {/* HEADER PAGINĂ */}
      <div className="max-w-3xl mb-16">
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tighter uppercase leading-none">
          Contactează <span className="text-blue-600">TrustBridge.</span>
        </h1>
        <p className="mt-6 text-xl text-gray-500 font-medium italic">
          "Suntem aici pentru a ne asigura că găsești expertul de care ai nevoie. Trimite-ne un mesaj pentru orice întrebare."
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 italic font-medium">
        
        {/* INFO CONTACT RAPID */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gray-900 p-10 rounded-[3rem] shadow-2xl text-white">
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-4 block italic">Suport Rapid</span>
            <h3 className="text-2xl font-black mb-6 uppercase tracking-tight">Echipa Noastră</h3>
            <div className="space-y-4 text-sm">
              <p className="flex items-center gap-3">
                <span className="text-blue-400">📍</span> București, România
              </p>
              <p className="flex items-center gap-3">
                <span className="text-blue-400">📧</span> suport@trustbridge.ro
              </p>
              <p className="flex items-center gap-3">
                <span className="text-blue-400">📞</span> +40 700 000 000
              </p>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
            <h4 className="font-black text-gray-900 uppercase text-xs mb-4 tracking-widest">Program de lucru</h4>
            <p className="text-gray-400 text-sm font-bold italic leading-relaxed">
              Luni - Vineri: 09:00 - 18:00<br />
              Sâmbătă: 10:00 - 14:00
            </p>
          </div>
        </div>

        {/* FORMULAR DE CONTACT GENERAL */}
        <div className="lg:col-span-2">
          <div className="bg-white p-10 md:p-16 rounded-[3.5rem] border border-gray-100 shadow-xl">
            <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase mb-10 italic">Trimite-ne un mesaj</h2>
            
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-3 ml-1">Numele tău</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 font-bold outline-none focus:ring-2 focus:ring-blue-100 transition" 
                    placeholder="Ex: Popescu Ion"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase mb-3 ml-1">Email</label>
                  <input 
                    type="email" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 font-bold outline-none focus:ring-2 focus:ring-blue-100 transition" 
                    placeholder="ion@exemplu.ro"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase mb-3 ml-1">Subiect</label>
                <input 
                  type="text" 
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 font-bold outline-none focus:ring-2 focus:ring-blue-100 transition" 
                  placeholder="Ex: Întrebare despre înregistrare"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase mb-3 ml-1">Mesajul tău</label>
                <textarea 
                  rows={5} 
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-6 py-4 font-bold outline-none focus:ring-2 focus:ring-blue-100 transition" 
                  placeholder="Scrie-ne cum te putem ajuta..."
                ></textarea>
              </div>

              <button 
                onClick={() => alert("Mesaj trimis echipei TrustBridge!")}
                className="w-full md:w-auto bg-blue-600 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-blue-700 transition shadow-lg"
              >
                Trimite Mesajul →
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}