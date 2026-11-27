import React from 'react';
import { motion } from 'motion/react';
import { useStore } from '../context/StoreContext';
import { ArrowRight, PlusCircle } from 'lucide-react';
import { IMG_HERO } from '../data/initialProducts';
import { ResilientImage } from './ResilientImage';
import { ProductCategory } from '../types';

const SPECIALTY_CARDS: {
  index: string;
  title: string;
  subtitle: string;
  category: ProductCategory;
}[] = [
  {
    index: '01.',
    title: 'Envelopamento',
    subtitle: 'Renovação de armários, cozinhas, portas, painéis e mobiliário sem obra',
    category: 'envelopamento',
  },
  {
    index: '02.',
    title: 'Películas',
    subtitle: 'Controle solar Nano Cerâmica, jateadas e privacidade para vidros e sacadas',
    category: 'peliculas',
  },
  {
    index: '03.',
    title: 'Decorativo',
    subtitle: 'Revestimentos táteis em mármore, carvalho, linho e metais para paredes',
    category: 'decorativo',
  },
  {
    index: '04.',
    title: 'PPF Superfícies',
    subtitle: 'Película TPU invisível contra manchas e riscos em bancadas, mesas e laca',
    category: 'ppf',
  },
];

export const Hero: React.FC = () => {
  const { setIsClientModalOpen, setActiveCategory, setOnlyClientProducts } = useStore();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSpecialtySelect = (cat: ProductCategory) => {
    setOnlyClientProducts(false);
    setActiveCategory(cat);
    scrollToSection('catalogo');
  };

  return (
    <section
      id="inicio"
      className="relative py-16 lg:py-20 px-4 md:px-8 border-b border-white/10 bg-[#09090B]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-medium text-[#F97316] tracking-wide mb-4">
              Prime Adesivos · Design de Interiores · Belém - PA
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.06] tracking-tight font-bold text-white mb-6 text-balance">
              Design de Interiores em{' '}
              <span className="orange-gradient-text">
                Envelopamento, Películas, Decorativo e PPF.
              </span>
            </h1>

            <p className="text-base text-zinc-300 max-w-xl leading-relaxed mb-8">
              Transforme cozinhas, armários, portas, paredes e fachadas envidraçadas sem poeira e
              sem quebra-quebra. Conheça nossa curadoria em revestimentos arquitetônicos, películas
              solares e PPF protetor para tampos e bancadas — além do Setor do Cliente para compra e
              venda direta de sobras de projeto.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
              <button
                onClick={() => scrollToSection('contato')}
                className="inline-flex items-center justify-center gap-2.5 bg-[#F97316] hover:bg-[#FB923C] text-[#09090B] font-bold text-sm px-7 py-3.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Entrar em contato</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsClientModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-[#121216] hover:bg-[#18181D] border border-white/15 hover:border-[#F97316]/60 text-zinc-100 font-medium text-sm px-6 py-3.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-[#F97316]" />
                <span>Cadastrar Produto</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400 pt-5 border-t border-white/10">
              <span>Retrofit limpo em 1 dia</span>
              <span aria-hidden="true">·</span>
              <span>Venda por metro linear ou bobina</span>
              <span aria-hidden="true">·</span>
              <span>Atendimento a arquitetos e residências</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full rounded-xl overflow-hidden border border-white/10 bg-[#121216] min-h-[320px] lg:min-h-[460px]">
              <ResilientImage
                src={IMG_HERO}
                alt="Projeto de design de interiores com armários envelopados e bancada protegida com PPF na Prime Adesivos"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/25 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#FDBA74] font-medium mb-1">
                    Interiores Contemporâneos · Retrofit & Proteção
                  </p>
                  <p className="font-display text-xl font-semibold text-white">
                    Marcenaria Preto Fosco, Madeira Nobre e Bancada Blindada com PPF
                  </p>
                </div>
                <button
                  onClick={() => scrollToSection('catalogo')}
                  className="text-xs font-semibold text-[#F97316] hover:text-[#FDBA74] whitespace-nowrap shrink-0 underline underline-offset-4 cursor-pointer self-start sm:self-end"
                >
                  Ver catálogo completo
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SPECIALTY_CARDS.map((card) => (
            <button
              key={card.category}
              onClick={() => handleSpecialtySelect(card.category)}
              className="card-prime p-5 rounded-xl text-left flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-[#F97316] tabular-nums block mb-2">
                  {card.index}
                </span>
                <h2 className="font-display text-lg font-semibold text-white group-hover:text-[#F97316] transition-colors">
                  {card.title}
                </h2>
                <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{card.subtitle}</p>
              </div>
              <span className="text-xs font-medium text-zinc-300 group-hover:text-[#F97316] mt-4 inline-flex items-center gap-1 transition-colors">
                Explorar linha <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
