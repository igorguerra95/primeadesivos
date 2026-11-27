import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { cartCount, setIsCartOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#09090B]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('inicio');
          }}
          className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded"
        >
          PRIME <span className="text-[#F97316]">ADESIVOS</span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400">
          <button
            onClick={() => scrollToSection('inicio')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Início
          </button>
          <button
            onClick={() => scrollToSection('catalogo')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Catálogo
          </button>
          <button
            onClick={() => scrollToSection('setor-cliente')}
            className="hover:text-[#F97316] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Setor do Cliente
          </button>
          <button
            onClick={() => scrollToSection('sobre')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Showroom
          </button>
          <button
            onClick={() => scrollToSection('contato')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contato
          </button>
        </nav>

        {/* Zone 3: Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F97316] hover:bg-[#FB923C] text-[#09090B] font-bold text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Abrir lista de cotação"
          >
            <ShoppingBag className="w-4 h-4 stroke-[2.25]" />
            <span>Cotação</span>
            {cartCount > 0 && (
              <span className="font-mono tabular-nums bg-[#09090B] text-[#F97316] px-1.5 py-0.5 rounded text-[11px] leading-none">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-[#121216] border border-white/10 text-zinc-200 hover:text-[#F97316]"
            aria-label="Alternar menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#09090B] border-b border-white/10 px-6 py-4 flex flex-col gap-3 text-sm font-medium">
          <button
            onClick={() => scrollToSection('inicio')}
            className="text-left py-2 text-zinc-200 hover:text-[#F97316] border-b border-white/5"
          >
            Início
          </button>
          <button
            onClick={() => scrollToSection('catalogo')}
            className="text-left py-2 text-zinc-200 hover:text-[#F97316] border-b border-white/5"
          >
            Catálogo Completo
          </button>
          <button
            onClick={() => scrollToSection('setor-cliente')}
            className="text-left py-2 text-[#F97316] border-b border-white/5"
          >
            Setor do Cliente
          </button>
          <button
            onClick={() => scrollToSection('sobre')}
            className="text-left py-2 text-zinc-200 hover:text-[#F97316] border-b border-white/5"
          >
            Showroom
          </button>
          <button
            onClick={() => scrollToSection('contato')}
            className="text-left py-2 text-zinc-200 hover:text-[#F97316]"
          >
            Contato
          </button>
        </div>
      )}
    </header>
  );
};
