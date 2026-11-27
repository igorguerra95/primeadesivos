import React from 'react';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside aria-label="Atendimento via WhatsApp" className="fixed bottom-5 right-5 z-40">
      <a
        href="https://wa.me/5500000000000?text=Ol%C3%A1%2C%20equipe%20Prime%20Adesivos!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento."
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-[#F97316] hover:bg-[#FB923C] text-[#09090B] shadow-xl hover:scale-105 transition-transform duration-200 border border-white/20"
        aria-label="Falar com a Prime Adesivos no WhatsApp"
      >
        <MessageCircle className="w-6 h-6 stroke-[2.25]" />
        <span className="absolute right-14 bg-[#121216] text-white text-xs font-medium py-1.5 px-3 rounded-lg border border-white/15 shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150">
          WhatsApp Prime Adesivos
        </span>
      </a>
    </aside>
  );
};
