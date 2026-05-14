/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/home/Hero';
import Topics from './components/home/Topics';
import ProtestMap from './components/protests/ProtestMap';
import NewsSection from './components/news/NewsSection';
import RegistrationModal from './components/auth/RegistrationModal';
import { Language } from './constants';

export default function App() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [lang, setLang] = useState<Language>('en');

  return (
    <div className="min-h-screen bg-white selection:bg-red-600 selection:text-white">
      <Navbar 
        onRegisterClick={() => setIsRegisterOpen(true)} 
        lang={lang}
        setLang={setLang}
      />
      
      <main>
        <Hero lang={lang} />
        <Topics lang={lang} />
        <ProtestMap />
        <NewsSection />
      </main>

      <footer className="py-24 bg-slate-900 text-white selection:bg-red-600 selection:text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 border-b border-white/5 pb-20">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-8 group cursor-pointer w-fit">
                <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-6 shadow-xl shadow-red-900/20">
                  <span className="text-white font-black text-3xl">A</span>
                </div>
                <div className="flex flex-col -space-y-1">
                  <span className="text-3xl font-black text-white tracking-tight uppercase">Andolan</span>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-red-500 uppercase">Independent Platform</span>
                </div>
              </div>
              <p className="text-slate-400 text-lg max-w-sm leading-relaxed font-medium">
                Andolan is a digital space dedicated to documenting social movements across India. 
                Our mission is to ensure every voice is heard and every struggle is remembered.
              </p>
            </div>
            
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-500 mb-10">Platform</h4>
              <ul className="space-y-5 text-sm font-bold uppercase tracking-widest text-slate-300">
                <li><a href="#home" className="hover:text-red-500 transition-colors">Manifesto</a></li>
                <li><a href="#topics" className="hover:text-red-500 transition-colors">Struggle</a></li>
                <li><a href="#map" className="hover:text-red-500 transition-colors">Ground Zero</a></li>
                <li><a href="#news" className="hover:text-red-500 transition-colors">Chronicle</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-500 mb-10">Connect</h4>
              <ul className="space-y-5 text-sm font-bold uppercase tracking-widest text-slate-300">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  contact@andolan.in
                </li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Newsletter</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Resource Hub</a></li>
                <li><a href="#" className="hover:text-red-500 transition-colors">Support Us</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-6">
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                © 2024 Andolan. Every Voice Counts.
              </p>
              <div className="h-px w-12 bg-slate-800" />
              <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">
                Registered in New Delhi
              </p>
            </div>
            <div className="flex gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              <a href="#" className="hover:text-white transition-colors">X / Twitter</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>

      <RegistrationModal 
        isOpen={isRegisterOpen} 
        onClose={() => setIsRegisterOpen(false)} 
      />
    </div>
  );
}

