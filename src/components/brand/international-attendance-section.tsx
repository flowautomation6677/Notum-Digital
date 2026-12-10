import React from "react";
import { Globe, MapPin, Users, MessageSquare, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { TechnicalGridOverlay } from "@/components/brand/geometric-pattern";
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
        "relative py-16 sm:py-24 lg:py-28 bg-gradient-to-b from-[#111921] via-brand-petroleum to-[#111921] border-b border-brand-slate/20 overflow-hidden",
        className
      )}
    >
      <TechnicalGridOverlay className="opacity-45" />
      <div
        className="absolute top-0 right-1/4 w-full max-w-[540px] h-[280px] bg-brand-sky/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-10 sm:space-y-12">
        {/* Cabeçalho + Destaques Numéricos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <Reveal className="lg:col-span-7 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy/80 border border-brand-sky/30 text-brand-sky text-xs font-semibold uppercase tracking-wider">
              <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Presença Internacional</span>
            </div>

            <h2
              id={headingId}
              className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight"
            >
              Atendimento no Exterior
            </h2>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl">
              Mora ou está fora do Brasil? A Notum realiza atendimentos presenciais em diversos países com nossa rede de parceiros locais, mantendo o mesmo padrão de segurança e suporte direto.
            </p>
          </Reveal>

          {/* Cards de Números em Destaque */}
          <StaggerGroup
            className="lg:col-span-5 grid grid-cols-2 gap-4"
            staggerDelay={0.08}
            delayChildren={0.05}
          >
            <StaggerItem className="flex">
              <div className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-white/[0.07] to-brand-petroleum-card/95 border border-brand-sky/35 p-4 sm:p-5 shadow-xl backdrop-blur-md transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/60 motion-reduce:hover:translate-y-0">
                <div
                  className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-brand-sky/45 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-sky">
                    +15
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-brand-sky/15 border border-brand-sky/30 flex items-center justify-center text-brand-sky shrink-0">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
                <p className="text-sm font-bold text-white leading-snug">
                  Mais de 15 países
                </p>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  Atendimento presencial fora do Brasil
                </p>
              </div>
            </StaggerItem>

            <StaggerItem className="flex">
              <div className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-white/[0.07] to-brand-petroleum-card/95 border border-brand-sky/35 p-4 sm:p-5 shadow-xl backdrop-blur-md transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/60 motion-reduce:hover:translate-y-0">
                <div
                  className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-brand-sky/45 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-sky">
                    +35
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-brand-sky/15 border border-brand-sky/30 flex items-center justify-center text-brand-sky shrink-0">
                    <Users className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>
                <p className="text-sm font-bold text-white leading-snug">
                  Mais de 35 parceiros
                </p>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  Parceiros locais para atendimento presencial
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>

        {/* Lista dos 15 Países Atendidos */}
        <div className="space-y-4">
          <Reveal delay={0.04} y={12}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                Países com atendimento presencial
              </h3>
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand-sky shrink-0" aria-hidden="true" />
                <span>Presencial com parceiros locais</span>
              </span>
            </div>
          </Reveal>

          <StaggerGroup
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5"
            staggerDelay={0.03}
            delayChildren={0.04}
          >
            {INTERNATIONAL_COUNTRIES.map((country) => (
              <StaggerItem key={country.code} className="flex" y={12} duration={0.35}>
                <div className="w-full flex flex-col justify-between gap-2.5 p-3.5 sm:p-4 rounded-xl bg-brand-petroleum-card/90 border border-brand-slate/30 shadow-md transition-[transform,box-shadow,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-sky/50 hover:bg-[#22343d] hover:shadow-lg hover:shadow-black/25 motion-reduce:hover:translate-y-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-brand-navy border border-brand-sky/35 text-brand-sky text-xs font-mono font-bold tracking-wider">
                      {country.code}
                    </span>
                    <MapPin className="w-3.5 h-3.5 text-brand-sky/60 shrink-0" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-semibold text-white leading-snug">
                    {country.name}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Faixa CTA WhatsApp */}
        <Reveal delay={0.06} y={14}>
          <div className="rounded-2xl bg-gradient-to-r from-brand-navy/95 to-brand-petroleum-card/95 border border-brand-sky/35 p-5 sm:p-7 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Precisa de atendimento presencial fora do Brasil?
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Fale no WhatsApp com a Notum para consultar cidades atendidas e agendar diretamente com um parceiro local.
              </p>
            </div>

            <Button
              href={getWhatsAppLink(whatsappMessage)}
              isExternal
              variant="primary"
              size="lg"
              className="w-full sm:w-auto shrink-0"
              leftIcon={<MessageSquare className="w-4 h-4 text-brand-petroleum" />}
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
