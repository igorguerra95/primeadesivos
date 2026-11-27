import React from 'react';
import { MapPin, Phone, ArrowUp } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { setIsClientModalOpen, setActiveCategory, setOnlyClientProducts } = useStore();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#09090B] text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-10">
          <div className="lg:col-span-5 space-y-3">
            <span className="font-display text-xl font-bold tracking-tight text-white block">
              PRIME <span className="text-[#F97316]">ADESIVOS</span>
            </span>
            <p className="text-zinc-400 leading-relaxed max-w-sm">
              Soluções para design de interiores em envelopamento de móveis e ambientes, películas
              arquitetônicas, vinis decorativos e PPF protetor para bancadas e superfícies em Belém
              - PA.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="text-white font-display text-xs font-semibold uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('inicio')}
                  className="hover:text-[#F97316] transition-colors cursor-pointer"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('catalogo')}
                  className="hover:text-[#F97316] transition-colors cursor-pointer"
                >
                  Catálogo
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('sobre')}
                  className="hover:text-[#F97316] transition-colors cursor-pointer"
                >
                  Showroom
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contato')}
                  className="hover:text-[#F97316] transition-colors cursor-pointer"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <h4 className="text-white font-display text-xs font-semibold uppercase tracking-wider">
              Setor do Cliente
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => setIsClientModalOpen(true)}
                  className="text-[#F97316] hover:text-[#FDBA74] font-medium cursor-pointer"
                >
                  Cadastrar Material
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setOnlyClientProducts(true);
                    setActiveCategory('todos');
                    scrollToSection('catalogo');
                  }}
                  className="hover:text-[#F97316] transition-colors cursor-pointer"
                >
                  Ver Lotes de Clientes
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('setor-cliente')}
                  className="hover:text-[#F97316] transition-colors cursor-pointer"
                >
                  Como Funciona
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <h4 className="text-white font-display text-xs font-semibold uppercase tracking-wider">
              Localização
            </h4>
            <p className="flex items-start gap-2 text-zinc-300">
              <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
              <span>Av. Alcindo Cacela, 624 — Umarizal, Belém - PA, 66060-000</span>
            </p>
            <p className="flex items-center gap-2 text-zinc-300 font-mono">
              <Phone className="w-4 h-4 text-[#F97316] shrink-0" />
              <span>(00) 00000-0000</span>
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <p>
            © {new Date().getFullYear()} Prime Adesivos · Design de Interiores: Envelopamento,
            Películas, Decorativo e PPF.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-zinc-400 hover:text-[#F97316] transition-colors cursor-pointer"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
