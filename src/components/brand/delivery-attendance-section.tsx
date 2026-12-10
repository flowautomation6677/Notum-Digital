import React from "react";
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
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { TechnicalGridOverlay } from "@/components/brand/geometric-pattern";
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
        "relative py-16 sm:py-24 lg:py-28 bg-[#111921] border-t border-b border-brand-slate/20 overflow-hidden",
        className
      )}
    >
      <TechnicalGridOverlay className="opacity-35" />
      <div
        className="absolute top-0 left-1/4 w-full max-w-[520px] h-[260px] bg-brand-sky/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-10 sm:space-y-12">
        {/* Bloco Principal: Copy Delivery + Card Destaque Videoconferência Única */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-7 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy/80 border border-brand-sky/30 text-brand-sky text-xs font-semibold uppercase tracking-wider">
              <Truck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Atendimento Delivery</span>
            </div>

            <h2
              id={headingId}
              className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white leading-[1.15]"
            >
              A Notum vai até você, sem precisar ir até a loja ou escritório
            </h2>

            <p className="text-base sm:text-xl text-brand-sky font-medium leading-relaxed">
              Um diferencial pensado para quem não tem tempo a perder: levamos o atendimento até o seu endereço, com a mesma segurança jurídica e agilidade da emissão presencial.
            </p>

            <p className="text-base text-gray-300 leading-relaxed max-w-2xl">
              Seja na sua empresa, no seu escritório ou em casa, você resolve a emissão do seu certificado digital sem sair do lugar. Nada de enfrentar trânsito, filas ou interromper o expediente para cumprir burocracia.
            </p>
          </Reveal>

          {/* Card de Destaque: Videoconferência feita uma única vez */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#1c2e39]/90 to-brand-petroleum-card/95 border border-brand-sky/45 p-6 sm:p-7 shadow-2xl backdrop-blur-md space-y-5">
              <div
                className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand-sky/55 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-sky/15 border border-brand-sky/35 text-brand-sky text-xs font-bold uppercase tracking-wider">
                <Video className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Videoconferência única</span>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                  Videoconferência feita uma única vez
                </h3>
                <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                  A validação por videoconferência precisa ser feita apenas uma vez. Após a renovação do seu certificado, você não precisa realizar a videoconferência novamente — menos etapas e muito mais praticidade no dia a dia.
                </p>
              </div>

              <ul className="space-y-2.5 pt-3 border-t border-brand-slate/25 text-sm text-gray-200">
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

        {/* Grid de Benefícios */}
        <StaggerGroup
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
          staggerDelay={0.07}
          delayChildren={0.04}
        >
          {DELIVERY_PILLARS.map((item) => {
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

        {/* Faixa CTA WhatsApp */}
        <Reveal delay={0.06} y={14}>
          <div className="rounded-2xl bg-gradient-to-r from-brand-navy/95 to-brand-petroleum-card/95 border border-brand-sky/35 p-5 sm:p-7 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Quer receber a Notum no seu endereço?
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Fale direto no WhatsApp com a nossa equipe para agendar seu Atendimento Delivery ou tirar dúvidas sobre a validação e renovação.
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
              Agendar Atendimento Delivery
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
