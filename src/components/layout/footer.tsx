import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  ShieldCheck,
  ArrowUpRight,
  ArrowUp,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion";
import { NotumGeometricPattern } from "@/components/brand/geometric-pattern";
import {
  NOTUM_ADDRESS,
  NOTUM_CNPJ,
  NOTUM_PHONE_DISPLAY,
  NOTUM_GOOGLE_MAPS_URL,
  NOTUM_FACEBOOK_URL,
  NOTUM_INSTAGRAM_URL,
  getWhatsAppLink,
} from "@/lib/utils";

export function Footer() {
  return (
    <footer className="relative surface-notum-footer text-slate-300 overflow-hidden pt-16 sm:pt-20 pb-24 sm:pb-12">
      {/* Linha luminosa fina no topo */}
      <div className="absolute inset-x-0 top-0 notum-hairline" aria-hidden="true" />

      {/* Textura sutil da marca mascarada */}
      <NotumGeometricPattern opacity={0.04} />

      {/* Marca d'água arquitetônica da lupa N */}
      <div
        className="absolute -right-24 bottom-8 w-80 h-80 sm:w-[440px] sm:h-[440px] opacity-[0.035] pointer-events-none select-none"
        aria-hidden="true"
      >
        <Image
          src="/brand/logo/simbolo.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <Reveal className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10" y={14} duration={0.45}>
        {/* =========================================================
            FAIXA SUPERIOR: CHAMADA DE CONTATO + CTA WHATSAPP
        ========================================================= */}
        <div className="pb-12 sm:pb-14 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
          <div className="space-y-3 max-w-2xl text-center md:text-left mx-auto lg:mx-0">
            <div className="flex items-center justify-center md:justify-start gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-brand-sky">
              <span className="w-6 h-px bg-brand-sky/60" aria-hidden="true" />
              <span>Atendimento Direto</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.35rem] font-medium tracking-[-0.02em] text-white leading-[1.12]">
              Fale com a equipe da Notum pelo WhatsApp
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Certificação Digital, Controle de Uso de Certificado, Atendimento Delivery e Atendimento no Exterior com atendimento técnico direto.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-end gap-3 shrink-0">
            <Button
              href={getWhatsAppLink("Olá! Gostaria de falar com o atendimento da Notum.")}
              isExternal
              variant="primary"
              size="lg"
              className="w-full sm:w-auto whitespace-nowrap"
              leftIcon={<MessageSquare className="w-4 h-4 text-[#0C161B]" />}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Falar no WhatsApp
            </Button>
          </div>
        </div>

        {/* =========================================================
            ÁREA PRINCIPAL: MARCA + SERVIÇOS + NAVEGAÇÃO + CONTATO
        ========================================================= */}
        <div className="py-12 sm:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 border-b border-white/[0.08]">
          {/* Coluna 1: Marca, Posicionamento e Selo de 7 Anos (4 colunas) */}
          <div className="md:col-span-2 lg:col-span-4 space-y-5 lg:pr-4 flex flex-col items-center md:items-start text-center md:text-left">
            <Link href="/" className="inline-block min-h-[44px] rounded-md">
              <div className="relative h-28 w-40 sm:h-32 sm:w-44 md:h-28 md:w-40 max-w-full">
                <Image
                  src="/brand/logo/logo-principal-fundo-escuro-footer.png"
                  alt="Notum Tecnologia e Soluções Ltda"
                  fill
                  sizes="(max-width: 640px) 160px, 176px"
                  className="object-contain object-center md:object-left"
                />
              </div>
            </Link>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Notum vem do latim e significa &quot;certificar&quot;. Unimos certificação digital, controle de uso de certificado e atendimento delivery em um único parceiro confiável para o seu negócio.
            </p>

            {/* Selo de 7 anos de atuação */}
            <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#0F1920] border border-brand-sky/25 text-left">
              <div className="w-8 h-8 rounded-md bg-brand-sky/12 border border-brand-sky/30 flex items-center justify-center text-brand-sky shrink-0">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="leading-tight">
                <span className="block font-display text-sm font-medium text-white">
                  7 anos de atuação
                </span>
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-brand-sky/90 mt-0.5">
                  Mesquita - RJ
                </span>
              </div>
            </div>
          </div>

          {/* Coluna 2: Serviços (3 colunas) */}
          <div className="lg:col-span-3 space-y-4 text-center md:text-left">
            <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-brand-sky">
              Serviços
            </h3>
            <ul className="space-y-0.5 lg:space-y-2.5 text-sm flex flex-col items-center md:items-start">
              <li>
                <Link
                  href="/certificado-digital/"
                  className="group inline-flex items-center justify-center md:justify-start gap-1.5 min-h-[44px] lg:min-h-0 py-2 lg:py-0 text-slate-300 hover:text-white transition-colors"
                >
                  <span>Certificado Digital</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-brand-sky/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                </Link>
              </li>
              <li>
                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center md:justify-start min-h-[44px] lg:min-h-0 py-2 lg:py-0 text-slate-300 hover:text-white transition-colors"
                >
                  Controle de Uso de Certificado
                </a>
              </li>
              <li>
                <a
                  href="#atendimento-delivery"
                  className="inline-flex items-center justify-center md:justify-start min-h-[44px] lg:min-h-0 py-2 lg:py-0 text-slate-300 hover:text-white transition-colors"
                >
                  Atendimento Delivery
                </a>
              </li>
              <li>
                <a
                  href="#atendimento-exterior"
                  className="inline-flex items-center justify-center md:justify-start min-h-[44px] lg:min-h-0 py-2 lg:py-0 text-slate-300 hover:text-white transition-colors"
                >
                  Atendimento no Exterior
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Navegação (2 colunas) */}
          <div className="lg:col-span-2 space-y-4 text-center md:text-left">
            <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-brand-sky">
              Navegação
            </h3>
            <ul className="space-y-0.5 lg:space-y-2.5 text-sm flex flex-col items-center md:items-start">
              <li>
                <a
                  href="#sobre"
                  className="inline-flex items-center justify-center md:justify-start min-h-[44px] lg:min-h-0 py-2 lg:py-0 text-slate-300 hover:text-white transition-colors"
                >
                  Sobre a Notum
                </a>
              </li>
              <li>
                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center md:justify-start min-h-[44px] lg:min-h-0 py-2 lg:py-0 text-slate-300 hover:text-white transition-colors"
                >
                  Serviços Especializados
                </a>
              </li>
              <li>
                <a
                  href="#diferenciais"
                  className="inline-flex items-center justify-center md:justify-start min-h-[44px] lg:min-h-0 py-2 lg:py-0 text-slate-300 hover:text-white transition-colors"
                >
                  Por que confiar na Notum
                </a>
              </li>
              <li>
                <a
                  href="#avaliacoes"
                  className="inline-flex items-center justify-center md:justify-start gap-1.5 min-h-[44px] lg:min-h-0 py-2 lg:py-0 text-slate-300 hover:text-white transition-colors"
                >
                  <span>Avaliações no Google</span>
                  <span className="text-amber-400 text-[11px]">★★★★★</span>
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="inline-flex items-center justify-center md:justify-start min-h-[44px] lg:min-h-0 py-2 lg:py-0 text-slate-300 hover:text-white transition-colors"
                >
                  Perguntas Frequentes
                </a>
              </li>
              <li>
                <Link
                  href="/certificado-digital/"
                  className="group inline-flex items-center justify-center md:justify-start gap-1 text-brand-sky hover:underline font-medium text-sm lg:text-xs min-h-[44px] lg:min-h-0 py-2 lg:py-0"
                >
                  <span>Landing Certificado Digital</span>
                  <ArrowUpRight className="w-3.5 h-3.5 lg:w-3 lg:h-3 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Contato (3 colunas) */}
          <div className="lg:col-span-3 space-y-4 text-center md:text-left">
            <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-brand-sky">
              Contato
            </h3>
            <ul className="space-y-2 lg:space-y-3.5 text-sm flex flex-col items-center md:items-start">
              <li className="flex flex-col md:flex-row items-center md:items-start gap-1.5 md:gap-3 py-1 lg:py-0 max-w-xs md:max-w-none">
                <MapPin className="w-4 h-4 text-brand-sky flex-shrink-0 md:mt-1" aria-hidden="true" />
                <a
                  href={NOTUM_GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors text-sm leading-relaxed"
                >
                  {NOTUM_ADDRESS}
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2.5 md:gap-3">
                <Phone className="w-4 h-4 text-brand-sky flex-shrink-0" aria-hidden="true" />
                <a
                  href={getWhatsAppLink("Olá! Gostaria de falar com o atendimento da Notum.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] lg:min-h-0 py-2 lg:py-0 text-slate-200 hover:text-brand-sky transition-colors font-medium"
                >
                  {NOTUM_PHONE_DISPLAY} (WhatsApp)
                </a>
              </li>
              <li className="flex items-center justify-center md:justify-start gap-2.5 md:gap-3">
                <Mail className="w-4 h-4 text-brand-sky flex-shrink-0" aria-hidden="true" />
                <a
                  href="mailto:contato@notumtecnologia.com.br"
                  className="inline-flex items-center min-h-[44px] lg:min-h-0 py-2 lg:py-0 text-slate-300 hover:text-brand-sky transition-colors break-all sm:break-normal"
                >
                  contato@notumtecnologia.com.br
                </a>
              </li>
            </ul>

            {/* Redes Sociais */}
            <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <a
                href={NOTUM_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] lg:min-h-[38px] px-3.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.1] hover:border-brand-sky/45 hover:bg-brand-sky/[0.08] text-xs font-medium text-slate-200 hover:text-white transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-brand-sky shrink-0" aria-hidden="true" />
                <span>@notumdigital</span>
              </a>
              <a
                href={NOTUM_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] lg:min-h-[38px] px-3.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.1] hover:border-brand-sky/45 hover:bg-brand-sky/[0.08] text-xs font-medium text-slate-200 hover:text-white transition-colors"
              >
                <Facebook className="w-3.5 h-3.5 text-brand-sky shrink-0" aria-hidden="true" />
                <span>Facebook</span>
              </a>
            </div>
          </div>
        </div>

        {/* =========================================================
            BARRA INFERIOR: CNPJ, ENDEREÇO, DIREITOS E VOLTAR AO TOPO
        ========================================================= */}
        <div className="pt-8 flex flex-col items-center md:items-start lg:flex-row lg:items-center justify-between gap-5 text-xs text-slate-400">
          <div className="space-y-1.5 text-center md:text-left">
            <p className="text-slate-300">
              © 2026 Notum Tecnologia e Soluções Ltda ·{" "}
              <span className="font-mono-tech text-slate-200">CNPJ {NOTUM_CNPJ}</span>. Todos os direitos reservados.
            </p>
            <p className="text-slate-500 leading-relaxed">
              {NOTUM_ADDRESS}
            </p>
          </div>

          <a
            href="#top"
            className="group inline-flex items-center justify-center gap-2 self-center md:self-start lg:self-auto min-h-[44px] lg:min-h-[38px] px-4 py-2 rounded-lg border border-white/[0.1] bg-white/[0.02] hover:border-brand-sky/45 hover:bg-brand-sky/[0.08] font-mono-tech text-[11px] uppercase tracking-[0.14em] text-slate-300 hover:text-brand-sky transition-colors shrink-0"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0" aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </footer>
  );
}
