import React, { useState } from 'react';
import { MapPin, Phone, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ContactSection: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Envelopamento de Móveis e Ambientes');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const formattedMsg = encodeURIComponent(
      `*CONTATO VIA SITE — PRIME ADESIVOS (INTERIORES)*\n\n` +
        `*Nome:* ${name.trim()}\n` +
        `*WhatsApp:* ${phone.trim()}\n` +
        `*E-mail:* ${email.trim() || 'Não informado'}\n` +
        `*Linha de Interesse:* ${subject}\n\n` +
        `*Detalhes do Ambiente:* ${message.trim() || 'Gostaria de solicitar um orçamento para design de interiores.'}`
    );

    window.open(`https://wa.me/5500000000000?text=${formattedMsg}`, '_blank');
    setSubmitted(true);
    showToast('Solicitação preparada para envio no WhatsApp.');
  };

  return (
    <section id="contato" className="py-20 px-4 md:px-8 bg-[#09090B] border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium text-[#F97316] mb-2">Atendimento & Visita Técnica</p>
          <h2 className="font-display text-3xl sm:text-4xl text-white font-bold tracking-tight">
            Solicite Orçamento para Seu Projeto de Interiores
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-3 leading-relaxed">
            Converse com nossos especialistas para orçar envelopamento de mobiliário, películas
            para vidros e sacadas, revestimentos decorativos ou PPF protetor para bancadas e mesas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#121216] border border-white/10 p-6 sm:p-8 rounded-xl space-y-6">
              <h3 className="font-display text-xl text-white font-semibold">
                Prime Adesivos · Showroom Umarizal
              </h3>

              <div className="space-y-5 text-xs sm:text-sm text-zinc-300">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#F97316] shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-white block mb-0.5">Endereço</span>
                    <p>Av. Alcindo Cacela, 624 — Umarizal</p>
                    <p className="text-zinc-400">Belém - PA · CEP 66060-000</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#F97316] shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-white block mb-0.5">
                      Central & WhatsApp
                    </span>
                    <a
                      href="https://wa.me/5500000000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FDBA74] hover:underline font-mono font-medium block"
                    >
                      (00) 00000-0000
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#F97316] shrink-0 mt-1" />
                  <div>
                    <span className="font-semibold text-white block mb-0.5">
                      Horário de Atendimento
                    </span>
                    <p>Segunda a Sexta: 08h00 às 18h00</p>
                    <p className="text-zinc-400">Sábado: 08h30 às 13h00</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href="https://wa.me/5500000000000?text=Ol%C3%A1%2C%20equipe%20Prime%20Adesivos!%20Gostaria%20de%20um%20or%C3%A7amento%20para%20design%20de%20interiores."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#09090B] hover:bg-[#18181D] border border-white/15 hover:border-[#F97316]/60 text-zinc-100 font-semibold text-xs sm:text-sm py-3 px-4 rounded-lg transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#F97316]" />
                  <span>Abrir Conversa no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#121216] border border-white/10 p-6 sm:p-8 rounded-xl">
              <h3 className="font-display text-xl text-white font-semibold mb-1">
                Solicitação de Orçamento
              </h3>
              <p className="text-xs text-zinc-400 mb-6">
                Informe o ambiente, medidas aproximadas ou material desejado para retorno rápido.
              </p>

              {submitted ? (
                <div className="p-8 rounded-xl bg-[#09090B] border border-[#F97316]/40 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#F97316] mx-auto" />
                  <h4 className="font-display text-xl text-white font-semibold">
                    Solicitação Pronta para Envio
                  </h4>
                  <p className="text-xs text-zinc-300 max-w-sm mx-auto">
                    Sua mensagem foi encaminhada para a central de interiores da Prime Adesivos em
                    Belém.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-lg bg-[#121216] border border-white/15 text-xs text-zinc-200 hover:text-white cursor-pointer"
                  >
                    Enviar Nova Mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Nome ou Escritório *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Seu nome completo"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#09090B] border border-white/15 rounded-lg py-2.5 px-3.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                        WhatsApp *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="(00) 00000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#09090B] border border-white/15 rounded-lg py-2.5 px-3.5 text-white font-mono placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                        E-mail
                      </label>
                      <input
                        type="email"
                        placeholder="contato@arquitetura.com.br"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#09090B] border border-white/15 rounded-lg py-2.5 px-3.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                        Linha de Interesse
                      </label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full bg-[#09090B] border border-white/15 rounded-lg py-2.5 px-3 text-white focus:outline-none focus:border-[#F97316]"
                      >
                        <option value="Envelopamento de Móveis e Ambientes">
                          Envelopamento de Móveis e Ambientes
                        </option>
                        <option value="Películas Arquitetônicas para Vidros">
                          Películas Arquitetônicas para Vidros
                        </option>
                        <option value="Vinil Decorativo para Paredes e Painéis">
                          Vinil Decorativo para Paredes e Painéis
                        </option>
                        <option value="PPF Proteção de Bancadas e Mesas">
                          PPF Proteção de Bancadas e Mesas
                        </option>
                        <option value="Anúncio no Setor do Cliente">
                          Anúncio no Setor do Cliente
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Detalhes do Ambiente ou Mobiliário
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Descreva os móveis (cozinha, guarda-roupa, mesa de jantar), vidros ou paredes e o acabamento desejado..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#09090B] border border-white/15 rounded-lg py-2.5 px-3.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#F97316]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#FB923C] text-[#09090B] font-bold text-xs sm:text-sm py-3.5 px-6 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Entrar em contato</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
