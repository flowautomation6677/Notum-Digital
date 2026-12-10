import React from "react";
import { Star, ExternalLink, ShieldCheck, CheckCircle, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CountUp,
  EditorialPhoto,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/motion";
import {
  NOTUM_GOOGLE_MAPS_URL,
  NOTUM_GOOGLE_RATING,
  NOTUM_GOOGLE_REVIEWS_COUNT,
  getWhatsAppLink,
} from "@/lib/utils";

export interface GoogleReviewItem {
  id: string;
  author: string;
  badge: string;
  rating: number;
  isLocalGuide?: boolean;
  timeAgo: string;
  text: string;
  initials: string;
  avatarBg: string;
  highlight?: boolean;
}

export const REAL_GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: "giovani-marques",
    author: "Giovani Marques",
    badge: "Local Guide · 19 avaliações",
    rating: 5,
    isLocalGuide: true,
    timeAgo: "2 semanas atrás",
    text: "Me atende a anos, super indico ! Faço todos os certificados dos meus clientes com eles . Nota 10 !",
    initials: "GM",
    avatarBg: "bg-amber-600",
    highlight: true,
  },
  {
    id: "mariane-barbosa",
    author: "Mariane Barbosa",
    badge: "3 avaliações",
    rating: 5,
    timeAgo: "2 semanas atrás",
    text: "validação do seu certificado de forma rápida, atendimento de milhões",
    initials: "MB",
    avatarBg: "bg-purple-600",
  },
  {
    id: "guilherme-carpes",
    author: "Guilherme Carpes",
    badge: "1 avaliação",
    rating: 5,
    timeAgo: "2 semanas atrás",
    text: "Agilidade e excelência na emissão de certificado digital!",
    initials: "GC",
    avatarBg: "bg-blue-600",
  },
  {
    id: "guilherme-henrique",
    author: "Guilherme Henrique",
    badge: "3 avaliações",
    rating: 5,
    timeAgo: "2 semanas atrás",
    text: "Atendimento, suporte e segurança aos clientes, uma empresa diferenciada, recomendo a todos!!",
    initials: "GH",
    avatarBg: "bg-teal-600",
  },
  {
    id: "natan-silva",
    author: "natan silva ferreira",
    badge: "3 avaliações · 1 foto",
    rating: 5,
    timeAgo: "2 semanas atrás",
    text: "Ótimo atendimento, super atenciosos, fui atendido por uma mulher super simpática, inteligente batemos um super papo.",
    initials: "NS",
    avatarBg: "bg-emerald-700",
  },
];

function GoogleGIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        fill="#EA4335"
      />
    </svg>
  );
}

interface GoogleReviewsSectionProps {
  id?: string;
  badgeText?: string;
  title?: string;
  subtitle?: string;
  whatsappMessage?: string;
}

export function GoogleReviewsSection({
  id = "avaliacoes-google",
  badgeText = "Avaliações Reais no Google",
  title = "Nota 5.0 no Google · Aprovado por quem utiliza",
  subtitle = "Veja a experiência de contadores, empresas e clientes que confiam na Notum Digital para emissão de certificados e tecnologia.",
  whatsappMessage = "Olá! Vi as avaliações 5 estrelas da Notum no Google e gostaria de atendimento.",
}: GoogleReviewsSectionProps) {
  const numericRating = parseFloat(NOTUM_GOOGLE_RATING.replace(",", ".")) || 5;
  const numericReviewsCount = parseInt(NOTUM_GOOGLE_REVIEWS_COUNT, 10) || 18;

  return (
    <section id={id} className="relative py-20 sm:py-28 lg:py-32 bg-[#0F171C] border-b border-white/[0.08] overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-12 sm:space-y-14">
        {/* Cabeçalho Assimétrico em Cascata + Card Resumo Google */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <StaggerGroup className="lg:col-span-7 space-y-4 text-left" staggerDelay={0.09}>
            <StaggerItem>
              <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-brand-sky">
                <span>06</span>
                <span className="w-8 h-px bg-brand-sky/45" aria-hidden="true" />
                <GoogleGIcon className="w-3.5 h-3.5 shrink-0" />
                <span>{badgeText}</span>
              </div>
            </StaggerItem>

            <StaggerItem>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold tracking-[-0.02em] text-white leading-[1.1]">
                {title}
              </h2>
            </StaggerItem>

            <StaggerItem>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            </StaggerItem>
          </StaggerGroup>

          {/* Resumo Verificado do Perfil Google com CountUp em 5,0 e 18 */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="notum-card-lift rounded-xl bg-[#152028] border border-white/[0.11] hover:border-brand-sky/40 p-5 sm:p-6 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.8)] space-y-5">
              <div className="flex items-start gap-3.5 text-left min-w-0">
                <div className="w-11 h-11 rounded-lg bg-white flex items-center justify-center shadow-sm shrink-0">
                  <GoogleGIcon className="w-6 h-6" />
                </div>
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-white text-sm sm:text-base tracking-tight">
                      NOTUM DIGITAL
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-mono-tech text-[10px] font-medium uppercase tracking-wider inline-flex items-center gap-1 shrink-0">
                      <CheckCircle className="w-3 h-3 shrink-0" /> Verificado
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Certificado Digital RJ · Mesquita, RJ
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-3xl sm:text-4xl font-medium tabular-nums text-white leading-none">
                    <CountUp
                      to={numericRating}
                      from={1}
                      decimals={1}
                      decimalSeparator=","
                      duration={1.2}
                    />
                  </span>
                  <div>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="block text-[11px] text-slate-400 mt-0.5">
                      (<CountUp to={numericReviewsCount} duration={1.1} /> avaliações)
                    </span>
                  </div>
                </div>

                <a
                  href={NOTUM_GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-[#0F171C] font-semibold text-xs transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 motion-reduce:hover:translate-y-0"
                >
                  <GoogleGIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>Conferir no Google</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Grid Assimétrico Editorial de Depoimentos (Destaque 2 cols + 4 avaliações + Faixa Visual CTA) */}
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5" staggerDelay={0.08}>
          {REAL_GOOGLE_REVIEWS.map((review) => {
            const isFeatured = Boolean(review.highlight);
            return (
              <StaggerItem
                key={review.id}
                className={isFeatured ? "md:col-span-2 lg:col-span-2 flex" : "flex"}
              >
                <article
                  className={`notum-card-lift relative w-full flex flex-col justify-between p-6 sm:p-7 rounded-xl border overflow-hidden ${
                    isFeatured
                      ? "bg-[#151D2B] border-brand-sky/35 hover:border-brand-sky/65 shadow-[0_24px_54px_-24px_rgba(0,0,0,0.8)]"
                      : "bg-[#141E25]/90 border-white/[0.08] hover:border-brand-sky/40 hover:bg-[#17232B]"
                  }`}
                >
                  {/* Aspas editoriais Fraunces sutis no card em destaque */}
                  {isFeatured && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none font-display text-[8rem] leading-none text-brand-sky/[0.07] absolute -bottom-8 right-6"
                    >
                      &rdquo;
                    </span>
                  )}

                  {/* Marca d'água Google */}
                  <div className="absolute top-5 right-5 opacity-25 pointer-events-none">
                    <GoogleGIcon className="w-4 h-4" />
                  </div>

                  <div className="relative space-y-4">
                    {/* Cabeçalho do Depoimento */}
                    <div className="flex items-center gap-3.5 pr-7">
                      <div
                        className={`w-10 h-10 rounded-lg ${review.avatarBg} text-white font-semibold flex items-center justify-center text-xs tracking-wider shrink-0`}
                      >
                        {review.initials}
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <h4 className="font-semibold text-white text-sm sm:text-[15px] leading-tight">
                          {review.author}
                        </h4>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs text-slate-400">{review.badge}</span>
                          {review.isLocalGuide && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 font-mono-tech text-[10px] font-medium">
                              Local Guide
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Estrelas + Data */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="font-mono-tech text-[11px] text-slate-500">
                        {review.timeAgo}
                      </span>
                    </div>

                    {/* Texto do Depoimento */}
                    <p
                      className={
                        isFeatured
                          ? "font-display italic text-lg sm:text-[1.35rem] text-white/95 leading-relaxed max-w-2xl"
                          : "text-sm text-slate-200 leading-relaxed"
                      }
                    >
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  {/* Rodapé do Card */}
                  <div className="relative pt-4 mt-5 border-t border-white/[0.07] flex items-center justify-between gap-2 flex-wrap text-xs text-slate-400">
                    <span className="flex items-center gap-1.5 text-brand-sky font-mono-tech text-[11px]">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" /> Avaliação 5 Estrelas
                    </span>
                    <span className="font-mono-tech text-[11px] text-slate-500">Google Maps</span>
                  </div>
                </article>
              </StaggerItem>
            );
          })}

          {/* Faixa CTA Editorial com Fotografia de Parceria e Confiança */}
          <StaggerItem className="md:col-span-2 lg:col-span-3 flex">
            <div className="notum-card-lift w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-5 sm:p-7 rounded-xl bg-[#131B26] border border-brand-sky/25 hover:border-brand-sky/50">
              {/* Fotografia Editorial de Parceria */}
              <div className="lg:col-span-3">
                <EditorialPhoto
                  src="/images/parceria-confianca.jpg"
                  alt="Aperto de mãos corporativo simbolizando relacionamento de confiança e parceria duradoura"
                  aspectClassName="aspect-[16/10] lg:aspect-[4/3]"
                  sizes="(max-width: 1024px) 100vw, 280px"
                  parallaxOffset={12}
                  showCorners={false}
                  delay={0.08}
                />
              </div>

              <div className="lg:col-span-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-brand-sky/12 border border-brand-sky/30 flex items-center justify-center text-brand-sky shrink-0 mt-0.5">
                  <Star className="w-4 h-4 fill-brand-sky text-brand-sky" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.015em] text-white">
                    Sua empresa merece esse padrão de atendimento
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Junte-se às dezenas de empresas e contadores que emitem seus certificados com agilidade total e nota máxima.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
                <Button
                  href={getWhatsAppLink(whatsappMessage)}
                  isExternal
                  variant="primary"
                  size="md"
                  className="justify-center whitespace-nowrap w-full sm:w-auto"
                  leftIcon={<MessageSquare className="w-4 h-4 text-[#0C161B]" />}
                >
                  Falar com a Notum
                </Button>
                <a
                  href={NOTUM_GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-xs text-slate-300 hover:text-brand-sky transition-colors min-h-[44px] lg:min-h-[38px] px-3 text-center whitespace-nowrap"
                >
                  <span>Ver todas as avaliações no perfil do Google</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>

        {/* Rodapé da Seção com Microcopys de Confiança */}
        <Reveal delay={0.08} y={14}>
          <div className="pt-5 flex flex-wrap items-center justify-center gap-y-3 gap-x-6 sm:gap-x-10 text-xs text-slate-400 border-t border-white/[0.08]">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-brand-sky shrink-0" />
              <span>100% de avaliações 5 estrelas no Google</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-brand-sky shrink-0" />
              <span>Validações presenciais e por videoconferência</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-brand-sky shrink-0" />
              <span>Atendimento humano e suporte imediato</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
