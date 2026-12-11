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
import {
  CountUp,
  EditorialPhoto,
  Reveal,
  SectionDividerReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/motion";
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
        "relative py-20 sm:py-28 lg:py-32 bg-[#10181D] border-b border-white/[0.08] overflow-hidden",
        className
      )}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-16 sm:space-y-20 lg:space-y-24">
        {/* =========================================================
            PARTE 1: ATENDIMENTO DELIVERY (A NOTUM VAI ATÉ O CLIENTE)
        ========================================================= */}
        <div className="space-y-10 sm:space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <StaggerGroup className="lg:col-span-7 space-y-5 text-left" staggerDelay={0.09}>
              <StaggerItem>
                <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-brand-sky">
                  <span>04</span>
                  <span className="w-8 h-px bg-brand-sky/45" aria-hidden="true" />
                  <Truck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Atendimento Delivery</span>
                </div>
              </StaggerItem>

              <StaggerItem>
                <h2
                  id={deliveryHeadingId}
                  className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-semibold tracking-[-0.02em] text-white leading-[1.1]"
                >
                  A Notum vai até você, onde você estiver
                </h2>
              </StaggerItem>

              <StaggerItem>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  Não precisa sair da sua empresa ou de casa para ir até uma loja ou escritório. Com o Atendimento Delivery da Notum, nossa equipe vai até o seu endereço para cuidar da validação do seu certificado digital com agilidade e comodidade.
                </p>
              </StaggerItem>

              <StaggerItem className="pt-1">
                <Button
                  href={getWhatsAppLink(deliveryWhatsappMessage)}
                  isExternal
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto border-brand-sky/35 hover:border-brand-sky/75"
                  leftIcon={<MessageSquare className="w-4 h-4 text-brand-sky" />}
                  rightIcon={<ArrowRight className="w-4 h-4 text-brand-sky" />}
                >
                  Agendar atendimento delivery
                </Button>
              </StaggerItem>
            </StaggerGroup>

            {/* Fotografia Editorial de Atendimento Delivery com Cortina + Parallax */}
            <div className="lg:col-span-5">
              <EditorialPhoto
                src="/images/atendimento-delivery-presencial.jpg"
                alt="Especialista da Notum realizando atendimento delivery de certificado digital no escritório do cliente com notebook, token e leitor de cartão"
                aspectClassName="aspect-[16/11]"
                sizes="(max-width: 1024px) 100vw, 490px"
                parallaxOffset={22}
                direction="left"
                showBrandMark
                delay={0.1}
              />
            </div>
          </div>

          {/* Faixa Editorial de Benefícios com divisórias finas */}
          <StaggerGroup
            className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-white/[0.09] divide-y md:divide-y-0 md:divide-x divide-white/[0.09]"
            staggerDelay={0.1}
            delayChildren={0.04}
          >
            {DELIVERY_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="flex">
                  <div
                    className={cn(
                      "group w-full py-7 md:py-8 md:px-8 space-y-3.5 transition-transform duration-300 ease-out hover:-translate-y-0.5 motion-reduce:hover:translate-y-0",
                      idx === 0 && "md:pl-0",
                      idx === DELIVERY_HIGHLIGHTS.length - 1 && "md:pr-0"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs tracking-[0.18em] text-brand-sky/85">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.1] group-hover:border-brand-sky/55 group-hover:bg-brand-sky/10 flex items-center justify-center text-brand-sky transition-colors duration-200">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-medium tracking-[-0.01em] text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>

        <SectionDividerReveal />

        {/* =========================================================
            PARTE 2: ATENDIMENTO NO EXTERIOR (PRESENCIAL)
        ========================================================= */}
        <div
          id={internationalId}
          aria-labelledby={internationalHeadingId}
          className="pt-2 space-y-10 sm:space-y-12"
        >
          {/* Cabeçalho em Cascata + Quadro Editorial de Números com CountUp */}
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
                <h3
                  id={internationalHeadingId}
                  className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-[-0.02em] text-white leading-[1.1]"
                >
                  Atendimento no Exterior
                </h3>
              </StaggerItem>

              <StaggerItem>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                  Mora ou está fora do Brasil? A Notum realiza atendimentos presenciais em diversos países com nossa rede de parceiros locais, mantendo o mesmo padrão de segurança e suporte direto.
                </p>
              </StaggerItem>
            </StaggerGroup>

            {/* Quadro Editorial Unificado de Números */}
            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="notum-card-lift grid grid-cols-2 divide-x divide-white/[0.1] rounded-xl bg-[#0C1419] border border-white/[0.11] hover:border-brand-sky/40 overflow-hidden shadow-[0_24px_56px_-24px_rgba(0,0,0,0.85)]">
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

          {/* Fotografia Panorâmica Orbital Global com Cortina + Parallax */}
          <EditorialPhoto
            src="/images/atendimento-exterior.jpg"
            alt="Vista noturna da Terra iluminada a partir da órbita representando atendimento presencial em mais de 15 países"
            aspectClassName="aspect-[16/8] sm:aspect-[21/7]"
            sizes="(max-width: 768px) 100vw, 1216px"
            parallaxOffset={26}
            overlayTone="navy"
            showBrandMark
            delay={0.08}
          />

          {/* Lista dos 15 Países Atendidos */}
          <div className="space-y-5">
            <Reveal delay={0.06} y={16}>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
                <h4 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-brand-sky">
                  Países com atendimento presencial
                </h4>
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
                <h4 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.015em] text-white">
                  Precisa de atendimento presencial fora do Brasil?
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Fale no WhatsApp com a Notum para consultar cidades atendidas e agendar diretamente com um parceiro local.
                </p>
              </div>

              <Button
                href={getWhatsAppLink(internationalWhatsappMessage)}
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
      </div>
    </section>
  );
}
