import React, { useState, useEffect } from 'react';
import { Menu, X, User, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Language, translations } from '@/src/constants';
import { useAuth } from '../../contexts/AuthContext';

interface NavbarProps {
  onRegisterClick: () => void;
  lang: Language;
  setLang: (l: Language) => void;
}

export default function Navbar({ onRegisterClick, lang, setLang }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, signOut } = useAuth();
  const t = translations[lang].nav;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.home, href: '#home' },
    { name: t.topics, href: '#topics' },
    { name: t.map, href: '#map' },
    { name: t.news, href: '#news' },
  ];

  const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'mr', name: 'मराठी' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
      isScrolled ? "py-4 bg-white/90 backdrop-blur-xl shadow-sm" : "py-6 bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center bg-white/70 backdrop-blur-md px-6 py-3 rounded-[2rem] border border-white/20 shadow-lg">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-red-600 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-6">
              <span className="text-white font-black text-2xl">A</span>
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-xl font-black text-slate-900 tracking-tight uppercase">Andolan</span>
              <span className="text-[8px] font-bold tracking-[0.2em] text-red-600 uppercase">Independent Platform</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-red-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-slate-100 rounded-full p-1 gap-1">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-[10px] font-bold transition-all",
                    lang === l.code ? "bg-white text-red-600 shadow-sm" : "text-slate-400 hover:text-slate-600"
                  )}
                >
                  {l.name}
                </button>
              ))}
            </div>

            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden md:flex flex-col items-end -space-y-1">
                  <span className="text-[10px] font-bold text-slate-900 uppercase truncate max-w-[100px]">
                    {user.displayName || 'User'}
                  </span>
                  <button 
                    onClick={() => signOut()}
                    className="text-[8px] font-bold text-red-600 uppercase tracking-widest hover:text-red-700 transition-colors"
                  >
                    Logout
                  </button>
                </div>
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-400">
                      <User size={20} />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <button
                onClick={onRegisterClick}
                className="px-6 py-2.5 bg-slate-900 text-white rounded-full hover:bg-red-600 transition-all font-bold text-sm flex items-center gap-2 shadow-lg shadow-slate-200"
              >
                <User size={16} />
                <span className="hidden sm:inline">{t.register}</span>
              </button>
            )}

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-slate-900"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-4 right-4 bg-white/95 backdrop-blur-2xl rounded-3xl mt-4 border border-slate-100 shadow-2xl p-8 lg:hidden"
          >
            <div className="flex flex-col gap-6 items-center">
              {user && (
                <div className="flex flex-col items-center gap-4 mb-4">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-xl">
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-400">
                        <User size={40} />
                      </div>
                    )}
                  </div>
                  <div className="text-center">
                    <p className="font-black text-slate-900 uppercase tracking-tight">{user.displayName || 'User'}</p>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{user.email}</p>
                  </div>
                </div>
              )}

              <div className="flex gap-2 p-1 bg-slate-100 rounded-full w-full">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "flex-1 py-3 rounded-full text-xs font-bold transition-all",
                      lang === l.code ? "bg-white text-red-600 shadow-sm" : "text-slate-400"
                    )}
                  >
                    {l.name}
                  </button>
                ))}
              </div>

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-black text-slate-900 hover:text-red-600 transition-colors uppercase tracking-tight"
                >
                  {link.name}
                </a>
              ))}
              
              {user ? (
                <button
                  onClick={() => {
                    signOut();
                    setIsOpen(false);
                  }}
                  className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold tracking-widest text-sm flex items-center justify-center gap-2"
                >
                  <LogOut size={18} />
                  SIGN OUT
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onRegisterClick();
                  }}
                  className="w-full py-5 bg-red-600 text-white rounded-2xl font-bold tracking-widest text-sm"
                >
                  {t.register}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
