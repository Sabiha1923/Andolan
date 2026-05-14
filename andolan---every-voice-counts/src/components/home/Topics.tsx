import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Briefcase, Users, Scale } from 'lucide-react';
import { Language, translations } from '@/src/constants';

const topicImages = {
  education: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=2671&auto=format&fit=crop",
  employment: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=2672&auto=format&fit=crop",
  rights: "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2669&auto=format&fit=crop",
  community: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto=format&fit=crop"
};

const icons = [BookOpen, Briefcase, Scale, Users];

export default function Topics({ lang }: { lang: Language }) {
  const t = translations[lang].topics;

  const topics = [
    { id: 'education', ...t.education },
    { id: 'unemployment', ...t.unemployment },
    { id: 'rights', title: lang === 'hi' ? 'नागरिक अधिकार' : lang === 'mr' ? 'नागरी हक्क' : 'Civil Rights', desc: lang === 'hi' ? 'समानता और न्याय के लिए संघर्ष।' : lang === 'mr' ? 'समानता आणि न्यायासाठी लढा.' : 'The fight for equality and justice.' },
    { id: 'community', title: lang === 'hi' ? 'सामुदायिक एकता' : lang === 'mr' ? 'सामुदायिक एकता' : 'Community Unity', desc: lang === 'hi' ? 'एकजुट होकर बदलाव लाना।' : lang === 'mr' ? 'एकत्र येऊन बदल घडवणे.' : 'Bringing change together.' }
  ];

  return (
    <section id="topics" className="py-24 bg-slate-50" lang={lang}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight"
          >
            {t.title}
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="w-24 h-1 bg-red-600 mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {topics.map((topic, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 flex flex-col h-full"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={topicImages[topic.id as keyof typeof topicImages]} 
                    alt={topic.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute top-4 left-4 p-3 bg-white/90 backdrop-blur rounded-2xl text-red-600 shadow-lg">
                    <Icon size={24} />
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-red-600 transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed font-devanagari">
                    {topic.desc}
                  </p>
                  
                  <div className="mt-auto pt-6">
                    <button className="text-sm font-bold uppercase tracking-widest text-slate-400 group-hover:text-red-600 transition-colors flex items-center gap-2">
                      {lang === 'hi' ? 'और जानें' : lang === 'mr' ? 'अधिक जाणून घ्या' : 'Learn More'}
                      <div className="w-1 h-1 rounded-full bg-slate-300 group-hover:bg-red-600" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
