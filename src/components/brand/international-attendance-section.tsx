import React from "react";
import { Globe, MapPin, Users, MessageSquare, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CountUp,
  EditorialPhoto,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/motion";
import { cn, getWhatsAppLink } from "@/lib/utils";

export interface InternationalCountry {
  code: string;
  name: string;
}

export const INTERNATIONAL_COUNTRIES: InternationalCountry[] = [
  { code: "UK", name: "Inglaterra" },
  { code: "CH", name: "Suíça" },
  { code: "ARG", name: "Argentina" },
  { code: "DEU", name: "Alemanha" },
  { code: "AUS", name: "Austrália" },
  { code: "CA", name: "Canadá" },
  { code: "CHN", name: "China" },
  { code: "EUA", name: "Estados Unidos" },
  { code: "EAU", name: "Emirados Árabes Unidos" },
  { code: "FR", name: "França" },
  { code: "IL", name: "Israel" },
  { code: "IT", name: "Itália" },
  { code: "JP", name: "Japão" },
  { code: "PT", name: "Portugal" },
  { code: "ES", name: "Espanha" },
];

export interface InternationalAttendanceSectionProps {
  id?: string;
  whatsappMessage?: string;
  className?: string;
}

export function InternationalAttendanceSection({
  id = "atendimento-exterior",
  whatsappMessage = "Olá! Gostaria de falar sobre o atendimento presencial no exterior da Notum.",
  className,
}: InternationalAttendanceSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "relative py-20 sm:py-28 lg:py-32 bg-[#121C22] border-b border-white/[0.08] overflow-hidden",
        className
      )}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-12 sm:space-y-14">
        {/* Cabeçalho em Cascata + Quadro Editorial de Métricas com Contagem Animada */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <StaggerGroup className="lg:col-span-7 space-y-4 text-left" staggerDelay={0.09}>
            <StaggerItem>
              <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-brand-sky">
                <span>05</span>
                <span className="w-8 h-px bg-brand-sky/45" aria-hidden="true" />
                <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Presença Internacional</span>
              </div>
            </StaggerItem>

            <StaggerItem>
              <h2
                id={headingId}
                className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-semibold tracking-[-0.02em] text-white leading-[1.1]"
              >
                Atendimento no Exterior
              </h2>
            </StaggerItem>

            <StaggerItem>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Mora ou está fora do Brasil? A Notum realiza atendimentos presenciais em diversos países com nossa rede de parceiros locais, mantendo o mesmo padrão de segurança e suporte direto.
              </p>
            </StaggerItem>
          </StaggerGroup>

          {/* Quadro Editorial Unificado de Números com CountUp */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="notum-card-lift grid grid-cols-2 divide-x divide-white/[0.1] rounded-xl bg-[#0D151B] border border-white/[0.11] hover:border-brand-sky/40 overflow-hidden shadow-[0_24px_56px_-24px_rgba(0,0,0,0.85)]">
              <div className="p-5 sm:p-6 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-4xl sm:text-[2.75rem] font-medium tabular-nums tracking-[-0.03em] text-brand-sky leading-none">
                    <CountUp to={15} prefix="+" duration={1.2} />
                  </span>
                  <Globe className="w-4 h-4 text-brand-sky/60 shrink-0" aria-hidden="true" />
                </div>
                <p className="text-sm font-semibold text-white leading-snug pt-1">
                  Mais de 15 países
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Atendimento presencial fora do Brasil
                </p>
              </div>

              <div className="p-5 sm:p-6 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-4xl sm:text-[2.75rem] font-medium tabular-nums tracking-[-0.03em] text-white leading-none">
                    <CountUp to={35} prefix="+" duration={1.35} />
                  </span>
                  <Users className="w-4 h-4 text-brand-sky/60 shrink-0" aria-hidden="true" />
                </div>
                <p className="text-sm font-semibold text-white leading-snug pt-1">
                  Mais de 35 parceiros
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Parceiros locais para atendimento presencial
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Painel Fotográfico Panorâmico: Conexão Global Noturna com Cortina + Parallax */}
        <EditorialPhoto
          src="/images/atendimento-exterior.jpg"
          alt="Vista noturna da Terra iluminada a partir da órbita representando presença e conexão internacional"
          aspectClassName="aspect-[16/8] sm:aspect-[21/7]"
          sizes="(max-width: 768px) 100vw, 1216px"
          parallaxOffset={28}
          overlayTone="navy"
          showBrandMark
          delay={0.08}
        />

        {/* Matriz Técnica dos 15 Países Atendidos */}
        <div className="space-y-5">
          <Reveal delay={0.06} y={16}>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
              <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-brand-sky">
                Países com atendimento presencial
              </h3>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-sky shrink-0" aria-hidden="true" />
                <span>Presencial com parceiros locais</span>
              </span>
            </div>
          </Reveal>

          <StaggerGroup
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3"
            staggerDelay={0.035}
            delayChildren={0.04}
          >
            {INTERNATIONAL_COUNTRIES.map((country) => (
              <StaggerItem key={country.code} className="flex" y={16} duration={0.45}>
                <div className="group relative w-full flex flex-col justify-between gap-2.5 p-3.5 sm:p-4 rounded-lg bg-[#16222A]/85 border border-white/[0.08] border-l-2 border-l-white/[0.12] transition-[transform,border-color,background-color,box-shadow] duration-250 ease-out hover:-translate-y-0.5 hover:border-white/[0.18] hover:border-l-brand-sky hover:bg-[#1B2B36] hover:shadow-[0_14px_30px_-16px_rgba(0,0,0,0.8)] motion-reduce:hover:translate-y-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-brand-sky">
                      {country.code}
                    </span>
                    <MapPin className="w-3.5 h-3.5 text-slate-500 group-hover:text-brand-sky transition-colors shrink-0" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-medium text-white leading-snug">
                    {country.name}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Faixa CTA WhatsApp */}
        <Reveal delay={0.08} y={18}>
          <div className="notum-card-lift rounded-xl bg-[#131C26] border border-brand-sky/25 hover:border-brand-sky/50 p-6 sm:p-8 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.75)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.015em] text-white">
                Precisa de atendimento presencial fora do Brasil?
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Fale no WhatsApp com a Notum para consultar cidades atendidas e agendar diretamente com um parceiro local.
              </p>
            </div>

            <Button
              href={getWhatsAppLink(whatsappMessage)}
              isExternal
              variant="primary"
              size="lg"
              className="w-full sm:w-auto shrink-0"
              leftIcon={<MessageSquare className="w-4 h-4 text-[#0C161B]" />}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Falar sobre atendimento no exterior
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
