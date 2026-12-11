import React from "react";
import Image from "next/image";
import {
  Truck,
  Video,
  MapPin,
  Clock,
  RefreshCw,
  CheckCircle2,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  EditorialPhoto,
  ParallaxLayer,
  Reveal,
  SectionDividerReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/motion";
import { cn, getWhatsAppLink } from "@/lib/utils";

export interface DeliveryAttendanceSectionProps {
  id?: string;
  whatsappMessage?: string;
  className?: string;
}

const DELIVERY_PILLARS = [
  {
    icon: MapPin,
    title: "No endereço mais prático para você",
    description:
      "Nossa equipe vai até a sua empresa, escritório ou residência, sem você precisar se deslocar até a loja ou ao nosso escritório.",
  },
  {
    icon: Clock,
    title: "Sem fila e sem parar sua rotina",
    description:
      "Agendamento direto com quem resolve: você economiza tempo, evita trânsito e mantém sua operação funcionando normalmente.",
  },
  {
    icon: RefreshCw,
    title: "Renovação muito mais rápida",
    description:
      "Como a videoconferência é feita uma única vez, após a renovação você não precisa passar novamente por essa etapa.",
  },
];

export function DeliveryAttendanceSection({
  id = "atendimento-delivery",
  whatsappMessage = "Olá! Vim pelo site da Notum e gostaria de agendar o Atendimento Delivery.",
  className,
}: DeliveryAttendanceSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "relative py-20 sm:py-28 lg:py-32 bg-[#10181D] border-t border-b border-white/[0.08] overflow-hidden",
        className
      )}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-12 sm:space-y-16">
        {/* Bloco Principal: Copy Delivery + Composição Fotográfica & Ficha Videoconferência Única */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          {/* Coluna Esquerda: Texto em Cascata + Foto Editorial de Atendimento */}
          <div className="lg:col-span-7 space-y-6 lg:space-y-8 text-left">
            <StaggerGroup className="space-y-5" staggerDelay={0.09} delayChildren={0.04}>
              <StaggerItem>
                <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-brand-sky">
                  <span>03</span>
                  <span className="w-8 h-px bg-brand-sky/45" aria-hidden="true" />
                  <Truck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Atendimento Delivery</span>
                </div>
              </StaggerItem>

              <StaggerItem>
                <h2
                  id={headingId}
                  className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-[-0.02em] text-white leading-[1.12]"
                >
                  A Notum vai até você, sem precisar ir até a loja ou escritório
                </h2>
              </StaggerItem>

              <StaggerItem>
                <p className="text-base sm:text-lg text-brand-sky/95 font-normal leading-relaxed max-w-2xl">
                  Um diferencial pensado para quem não tem tempo a perder: levamos o atendimento até o seu endereço, com a mesma segurança jurídica e agilidade da emissão presencial.
                </p>
              </StaggerItem>

              <StaggerItem>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  Seja na sua empresa, no seu escritório ou em casa, você resolve a emissão do seu certificado digital sem sair do lugar. Nada de enfrentar trânsito, filas ou interromper o expediente para cumprir burocracia.
                </p>
              </StaggerItem>
            </StaggerGroup>

            {/* Fotografia Editorial com Revelação em Cortina e Parallax */}
            <EditorialPhoto
              src="/images/atendimento-delivery-presencial.jpg"
              alt="Especialista da Notum realizando validação presencial de certificado digital no escritório do cliente com notebook, leitor de cartão e token USB"
              aspectClassName="aspect-[16/9]"
              sizes="(max-width: 1024px) 100vw, 680px"
              parallaxOffset={20}
              showBrandMark
              delay={0.12}
            />
          </div>

          {/* Coluna Direita: Fotografia de Validação Remota + Painel Técnico Videoconferência Única */}
          <div className="lg:col-span-5 flex flex-col-reverse lg:flex-col gap-5">
            <EditorialPhoto
              src="/images/videoconferencia-suporte.jpg"
              alt="Mãos digitando em notebook durante atendimento e validação digital"
              aspectClassName="aspect-[16/10]"
              sizes="(max-width: 1024px) 100vw, 480px"
              parallaxOffset={18}
              direction="left"
              delay={0.08}
            />

            <Reveal delay={0.14} y={24}>
              <div className="notum-card-lift relative overflow-hidden rounded-xl bg-[#152129] border border-white/[0.1] border-l-2 border-l-brand-sky p-6 sm:p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)] space-y-5 hover:border-brand-sky/45">
                <div className="flex items-center gap-2.5 font-mono-tech text-[11px] font-medium uppercase tracking-[0.18em] text-brand-sky">
                  <Video className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Videoconferência única</span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.015em] text-white leading-snug">
                    Videoconferência feita uma única vez
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                    A validação por videoconferência precisa ser feita apenas uma vez. Após a renovação do seu certificado, você não precisa realizar a videoconferência novamente, com menos etapas e muito mais praticidade no dia a dia.
                  </p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-white/[0.08] text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-sky shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Validação por vídeo realizada somente uma vez</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-sky shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Após a renovação, sem necessidade de repetir a videoconferência</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <SectionDividerReveal />

        {/* Faixa Editorial de Benefícios */}
        <StaggerGroup
          className="grid grid-cols-1 md:grid-cols-3 border-b border-white/[0.09] divide-y md:divide-y-0 md:divide-x divide-white/[0.09]"
          staggerDelay={0.1}
          delayChildren={0.04}
        >
          {DELIVERY_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title} className="flex">
                <div
                  className={cn(
                    "group w-full py-7 md:py-8 md:px-8 space-y-3.5 transition-transform duration-300 ease-out hover:-translate-y-0.5 motion-reduce:hover:translate-y-0",
                    idx === 0 && "md:pl-0",
                    idx === DELIVERY_PILLARS.length - 1 && "md:pr-0"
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

        {/* Faixa CTA WhatsApp */}
        <Reveal delay={0.08} y={20}>
          <div className="notum-card-lift relative overflow-hidden rounded-xl bg-[#131D27] border border-brand-sky/25 hover:border-brand-sky/50 p-6 sm:p-8 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.75)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <ParallaxLayer
              offset={16}
              className="absolute -right-8 -bottom-10 w-36 h-36 opacity-[0.07] pointer-events-none select-none"
            >
              <Image src="/brand/logo/simbolo.png" alt="" fill className="object-contain" />
            </ParallaxLayer>

            <div className="relative space-y-1.5 max-w-2xl">
              <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.015em] text-white">
                Quer receber a Notum no seu endereço?
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Fale direto no WhatsApp com a nossa equipe para agendar seu Atendimento Delivery ou tirar dúvidas sobre a validação e renovação.
              </p>
            </div>

            <Button
              href={getWhatsAppLink(whatsappMessage)}
              isExternal
              variant="primary"
              size="lg"
              className="relative w-full sm:w-auto shrink-0"
              leftIcon={<MessageSquare className="w-4 h-4 text-[#0C161B]" />}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Agendar Atendimento Delivery
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
