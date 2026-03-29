"use client";

import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navLinks = [
    { label: "Acasă", href: "/" },
    { label: "Categorii", href: "/categorii" },
    { label: "Metodologie", href: "/metodologie" },
    { label: "Blog", href: "/blog" },
  ];

  return (
    <html lang="ro">
      <body className="antialiased bg-gray-50 text-gray-900 font-sans selection:bg-blue-600 selection:text-white">
        
        {/* HEADER MODIFICAT - AMBELE BUTOANE PREZENTE */}
        <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-xl z-[60] border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-4 h-24 flex items-center justify-between">
            <Link href="/" className="text-2xl font-black tracking-tighter uppercase italic">
              TRUST<span className="text-blue-600">BRIDGE</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-2 text-[13px] font-black uppercase tracking-widest">
              {navLinks.map((link) => {
                const isActiv = pathname === link.href;
                return (
                  <Link 
                    key={link.href}
                    href={link.href} 
                    className={`relative px-4 py-4 transition-all duration-300 group ${isActiv ? 'text-blue-600' : 'text-gray-400 hover:text-gray-900'}`}
                  >
                    <span className="relative z-10">{link.label}</span>
                    <span className={`absolute bottom-0 left-0 h-[4px] bg-blue-600 transition-all duration-300 ${isActiv ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'}`}></span>
                  </Link>
                );
              })}
              
              {/* GRUP BUTOANE ACTIUNE */}
              <div className="flex items-center gap-3 ml-4">
                <Link href="/login" className="px-6 py-4 text-gray-900 font-black border-2 border-gray-900 rounded-2xl hover:bg-gray-900 hover:text-white transition active:scale-95 whitespace-nowrap text-[11px] uppercase tracking-widest">
                  Login
                </Link>
                <Link href="/inregistrare-expert" className="px-6 py-4 bg-blue-600 text-white font-black border-2 border-blue-600 rounded-2xl hover:bg-blue-700 hover:border-blue-700 transition shadow-lg active:scale-95 whitespace-nowrap text-[11px] uppercase tracking-widest">
                  Înregistrare
                </Link>
              </div>
            </nav>
          </div>
        </header>

        <main className="min-h-screen pt-24">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="bg-white border-t border-gray-100 pt-32 pb-16 px-4">
          <div className="max-w-6xl mx-auto font-black uppercase tracking-widest text-[10px]">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24 italic">
              <div className="md:col-span-1">
                <span className="text-2xl font-black tracking-tighter">TRUST<span className="text-blue-600">BRIDGE</span></span>
                <p className="mt-6 text-gray-400 normal-case tracking-normal">Expertul de care ai nevoie.</p>
              </div>
              <div>
                <h4 className="text-gray-900 mb-10">Servicii</h4>
                <ul className="space-y-5 text-gray-500">
                  <li><Link href="/categorii" className="hover:text-blue-600 transition">Vezi Categorii</Link></li>
                  <li><Link href="/metodologie" className="hover:text-blue-600 transition">Verificare</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-gray-900 mb-10">Suport</h4>
                <ul className="space-y-5 text-gray-500">
                  <li><Link href="/contact" className="hover:text-blue-600 transition">Contact</Link></li>
                  <li><Link href="/ajutor" className="hover:text-blue-600 transition">FAQ</Link></li>
                </ul>
              </div>
              <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 text-center flex items-center justify-center">
                <Link href="/contact" className="text-blue-600 hover:text-blue-700 transition block">Contact Rapid</Link>
              </div>
            </div>
            <div className="pt-12 border-t border-gray-50 text-gray-400 italic">
              <span>© 2026 TrustBridge România. Expertul de care ai nevoie.</span>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}