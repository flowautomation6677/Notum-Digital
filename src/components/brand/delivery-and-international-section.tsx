import React from "react";
import {
  Truck,
  Globe,
  MapPin,
  Users,
  Clock,
  ShieldCheck,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { TechnicalGridOverlay } from "@/components/brand/geometric-pattern";
import { INTERNATIONAL_COUNTRIES } from "@/components/brand/international-attendance-section";
import { cn, getWhatsAppLink } from "@/lib/utils";

export interface DeliveryAndInternationalSectionProps {
  id?: string;
  internationalId?: string;
  deliveryWhatsappMessage?: string;
  internationalWhatsappMessage?: string;
  className?: string;
}

const DELIVERY_HIGHLIGHTS = [
  {
    icon: MapPin,
    title: "No endereço que você escolher",
    description:
      "Atendemos diretamente na sua empresa, escritório ou residência, sem você precisar ir até uma loja física.",
  },
  {
    icon: Clock,
    title: "Sem fila e sem interromper sua rotina",
    description:
      "Agendamento direto com a equipe da Notum para validar seu certificado sem perder tempo com deslocamento.",
  },
  {
    icon: ShieldCheck,
    title: "Mesmo rigor técnico ICP-Brasil",
    description:
      "Conferência completa da documentação e suporte humano do início ao fim para seu certificado sair pronto para uso.",
  },
];

export function DeliveryAndInternationalSection({
  id = "atendimento-delivery-exterior",
  internationalId = "atendimento-exterior",
  deliveryWhatsappMessage = "Olá! Vi a página de Certificado Digital da Notum e gostaria de agendar o Atendimento Delivery.",
  internationalWhatsappMessage = "Olá! Vi a página de Certificado Digital da Notum e gostaria de falar sobre o atendimento presencial no exterior.",
  className,
}: DeliveryAndInternationalSectionProps) {
  const deliveryHeadingId = `${id}-heading`;
  const internationalHeadingId = `${internationalId}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={deliveryHeadingId}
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
      <div
        className="absolute bottom-1/4 left-0 w-full max-w-[460px] h-[260px] bg-brand-sky/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-14 sm:space-y-16 lg:space-y-20">
        {/* =========================================================
            PARTE 1: ATENDIMENTO DELIVERY (A NOTUM VAI ATÉ O CLIENTE)
        ========================================================= */}
        <div className="space-y-8 sm:space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <Reveal className="lg:col-span-8 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy/80 border border-brand-sky/30 text-brand-sky text-xs font-semibold uppercase tracking-wider">
                <Truck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Atendimento Delivery</span>
              </div>

              <h2
                id={deliveryHeadingId}
                className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight"
              >
                A Notum vai até você, onde você estiver
              </h2>

              <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl">
                Não precisa sair da sua empresa ou de casa para ir até uma loja ou escritório. Com o Atendimento Delivery da Notum, nossa equipe vai até o seu endereço para cuidar da validação do seu certificado digital com agilidade e comodidade.
              </p>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-4 flex lg:justify-end">
              <Button
                href={getWhatsAppLink(deliveryWhatsappMessage)}
                isExternal
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto border-brand-sky/40 hover:border-brand-sky/75"
                leftIcon={<MessageSquare className="w-4 h-4 text-brand-sky" />}
                rightIcon={<ArrowRight className="w-4 h-4 text-brand-sky" />}
              >
                Agendar atendimento delivery
              </Button>
            </Reveal>
          </div>

          <StaggerGroup
            className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
            staggerDelay={0.07}
            delayChildren={0.04}
          >
            {DELIVERY_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="flex">
                  <div className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-white/[0.06] to-brand-petroleum-card/95 border border-brand-slate/30 p-5 sm:p-6 shadow-lg backdrop-blur-md space-y-3 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/50 hover:shadow-xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                    <div
                      className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-brand-sky/35 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="w-10 h-10 rounded-xl bg-brand-sky/15 border border-brand-sky/35 flex items-center justify-center text-brand-sky">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>

        {/* =========================================================
            PARTE 2: ATENDIMENTO NO EXTERIOR (PRESENCIAL)
        ========================================================= */}
        <div
          id={internationalId}
          aria-labelledby={internationalHeadingId}
          className="pt-12 sm:pt-14 lg:pt-16 border-t border-brand-slate/25 space-y-10 sm:space-y-12"
        >
          {/* Cabeçalho + Destaques Numéricos */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <Reveal className="lg:col-span-7 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy/80 border border-brand-sky/30 text-brand-sky text-xs font-semibold uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Presença Internacional</span>
              </div>

              <h3
                id={internationalHeadingId}
                className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white leading-tight"
              >
                Atendimento no Exterior
              </h3>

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

          {/* Lista dos 15 Países Atendidos (reutilizada sem duplicação) */}
          <div className="space-y-4">
            <Reveal delay={0.04} y={12}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                  Países com atendimento presencial
                </h4>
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
                <h4 className="text-lg sm:text-xl font-bold text-white">
                  Precisa de atendimento presencial fora do Brasil?
                </h4>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Fale no WhatsApp com a Notum para consultar cidades atendidas e agendar diretamente com um parceiro local.
                </p>
              </div>

              <Button
                href={getWhatsAppLink(internationalWhatsappMessage)}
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
      </div>
    </section>
  );
}
