import React from 'react';
import { Check } from 'lucide-react';
import { IMG_STUDIO } from '../data/initialProducts';
import { ResilientImage } from './ResilientImage';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="sobre"
      className="py-20 px-4 md:px-8 bg-[#121216] border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-medium text-[#F97316] mb-2">
            Ateliê de Superfícies & Interiores · Belém - PA
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-white font-bold tracking-tight text-balance">
            Renovação Arquitetônica Limpa.{' '}
            <span className="orange-gradient-text">Sem Poeira, Barulho ou Quebra-Quebra.</span>
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base mt-4 leading-relaxed">
            Sediada no Umarizal, em Belém do Pará, a Prime Adesivos reúne showroom de texturas
            arquitetônicas, consultoria para escritórios de design de interiores e instalação
            especializada de películas, revestimentos decorativos e PPF para mobiliário nobre.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-14">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 text-zinc-300 text-sm leading-relaxed">
            <div className="space-y-4">
              <p>
                Reformas convencionais de cozinhas, banheiros, portas e salas corporativas exigem
                semanas de obra, entulho e altos custos de marcenaria nova. Nossos revestimentos
                arquitetônicos permitem transformar completamente armários, painéis, divisórias e
                bancadas em poucas horas, com acabamento tátil idêntico à madeira, pedra ou metal.
              </p>
              <p>
                Para arquitetos, designers de interiores, marceneiros e clientes finais, oferecemos
                tanto a execução completa no ambiente quanto a venda de bobinas por metro linear —
                além de um setor colaborativo exclusivo para reaproveitamento de sobras de projeto.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold text-xs">Instalação Sem Cheiro</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Ambientes residenciais e escritórios prontos para uso imediato após a aplicação.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold text-xs">Showroom de Amostras</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Catálogo físico com mais de 200 texturas de mármores, madeiras, linhos e metais.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] rounded-xl overflow-hidden border border-white/10 bg-[#09090B]">
              <ResilientImage
                src={IMG_STUDIO}
                alt="Showroom de Design de Interiores Prime Adesivos"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-xs font-medium text-[#F97316]">Showroom & Ateliê Técnico</p>
                <p className="font-display text-lg font-semibold text-white mt-0.5">
                  Av. Alcindo Cacela, 624 — Umarizal, Belém - PA
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-[#09090B] border border-white/10 p-6 rounded-xl">
            <span className="font-mono text-xs text-[#F97316] font-semibold block mb-2">01.</span>
            <h3 className="font-display text-base font-semibold text-white mb-1.5">
              Envelopamento de Móveis
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Renovação de armários de cozinha, closets, portas, elevadores e eletrodomésticos com
              acabamento perfeito.
            </p>
          </div>

          <div className="bg-[#09090B] border border-white/10 p-6 rounded-xl">
            <span className="font-mono text-xs text-[#F97316] font-semibold block mb-2">02.</span>
            <h3 className="font-display text-base font-semibold text-white mb-1.5">
              Películas Arquitetônicas
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Controle solar Nano Cerâmica para sacadas e fachadas, além de jateadas para privacidade
              em escritórios e boxes.
            </p>
          </div>

          <div className="bg-[#09090B] border border-white/10 p-6 rounded-xl">
            <span className="font-mono text-xs text-[#F97316] font-semibold block mb-2">03.</span>
            <h3 className="font-display text-base font-semibold text-white mb-1.5">
              Vinil Decorativo
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Paredes, cabeceiras, drywall e balcões em mármores nobres, carvalho natural, cimento
              queimado e aço escovado.
            </p>
          </div>

          <div className="bg-[#09090B] border border-white/10 p-6 rounded-xl">
            <span className="font-mono text-xs text-[#F97316] font-semibold block mb-2">04.</span>
            <h3 className="font-display text-base font-semibold text-white mb-1.5">
              PPF de Superfícies
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Blindagem transparente ou fosca em TPU de 200 micras para mesas de mármore, granito e
              móveis laqueados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
