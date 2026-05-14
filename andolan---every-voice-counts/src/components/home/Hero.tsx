import React from 'react';
import { motion } from 'motion/react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Language, translations } from '@/src/constants';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1595113316349-9fa4ee24f884?q=80&w=2672&auto=format&fit=crop",
    location: "Mumbai",
    year: "2024"
  },
  {
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2670&auto=format&fit=crop",
    location: "Rural India",
    year: "2024"
  },
  {
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2670&auto=format&fit=crop",
    location: "Delhi",
    year: "2024"
  }
];

export default function Hero({ lang }: { lang: Language }) {
  const t = translations[lang].hero;
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="home" className="relative pt-24 pb-12 lg:pt-32 lg:pb-24 bg-white overflow-hidden" lang={lang}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content side */}
          <div className="flex-1 text-center lg:text-left z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              <span className="text-sm font-bold text-red-600 uppercase tracking-widest">{t.badge}</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-6 tracking-tight"
            >
              {t.title1} <span className="text-red-600">{t.title2}</span> {t.title3}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              {t.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#map"
                className="px-8 py-4 bg-red-600 text-white rounded-2xl font-bold text-lg hover:bg-red-700 transition-all shadow-lg shadow-red-200 hover:-translate-y-1"
              >
                {t.cta}
              </a>
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" />
                  </div>
                ))}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-900 text-white text-[10px] font-bold">
                  +1.2M
                </div>
              </div>
            </motion.div>
          </div>

          {/* Carousel side */}
          <div className="flex-1 w-full relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl border-4 border-white bg-slate-50" ref={emblaRef}>
              <div className="flex">
                {slides.map((slide, index) => (
                  <div key={index} className="flex-[0_0_100%] min-w-0 relative aspect-[4/3]">
                    <img 
                      src={slide.image} 
                      alt={`Slide ${index + 1}`}
                      className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                      <p className="text-xs font-bold uppercase tracking-widest text-red-500 mb-1">{slide.location}</p>
                      <p className="text-xl font-bold">{slide.year} Dispatch</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="absolute -bottom-6 right-12 flex gap-2">
              <button 
                onClick={scrollPrev}
                className="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-slate-900 hover:text-red-600 transition-all border border-slate-100"
              >
                <ArrowLeft size={20} />
              </button>
              <button 
                onClick={scrollNext}
                className="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center text-slate-900 hover:text-red-600 transition-all border border-slate-100"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
