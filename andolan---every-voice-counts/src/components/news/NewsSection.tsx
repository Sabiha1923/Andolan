import React from 'react';
import { motion } from 'motion/react';
import { Newspaper, ArrowUpRight, Clock, MapPin } from 'lucide-react';

const newsItems = [
  {
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2670&auto=format&fit=crop",
    category: "Dispatch",
    title: "Educational Reforms Movement Gains Momentum",
    summary: "Large-scale student mobilization across major cities demanding curriculum modernization and increased funding for research institutes.",
    source: "Ground Network",
    date: "12 May 2024",
    location: "National"
  },
  {
    image: "https://images.unsplash.com/photo-1572949645841-094f3a9c4c94?q=80&w=2670&auto=format&fit=crop",
    category: "Crisis",
    title: "Unemployment Awareness Campaign in Rural Belts",
    summary: "Local leaders initiate door-to-door awareness programs to address the growing concern of job scarcity in agricultural sectors.",
    source: "Bharat Voice",
    date: "10 May 2024",
    location: "Rural India"
  },
  {
    image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=2670&auto=format&fit=crop",
    category: "Update",
    title: "Civil Rights Symposium Held in Mumbai",
    summary: "Legal experts and activists convene to discuss the protection of worker rights in the rapidly evolving gig economy.",
    source: "Independent Press",
    date: "08 May 2024",
    location: "Mumbai"
  }
];

export default function NewsSection() {
  return (
    <section id="news" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-red-50 text-red-600 flex items-center justify-center rounded-2xl">
              <Newspaper size={32} />
            </div>
            <div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Latest Updates</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Stories from the ground</p>
            </div>
          </div>
          <button className="px-8 py-3 bg-slate-900 text-white rounded-xl text-sm font-bold tracking-widest hover:bg-red-600 transition-all uppercase shadow-lg shadow-slate-200">
            Full Archive
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {newsItems.map((news, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col bg-slate-50 rounded-[2.5rem] overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-500"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={news.image} 
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur rounded-full text-[10px] font-bold text-red-600 uppercase tracking-widest shadow-sm">
                  {news.category}
                </div>
              </div>

              <div className="p-10 flex flex-col flex-1">
                <div className="flex items-center gap-4 mb-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span className="flex items-center gap-1"><Clock size={12} /> {news.date}</span>
                  <span className="flex items-center gap-1"><MapPin size={12} /> {news.location}</span>
                </div>

                <h3 className="text-2xl font-black text-slate-900 mb-6 leading-tight group-hover:text-red-600 transition-colors">
                  {news.title}
                </h3>

                <p className="text-slate-600 text-lg leading-relaxed mb-10 flex-1">
                  {news.summary}
                </p>

                <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Source: <span className="text-slate-900">{news.source}</span>
                  </div>
                  <button className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-900 group-hover:bg-red-600 group-hover:text-white transition-all">
                    <ArrowUpRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
