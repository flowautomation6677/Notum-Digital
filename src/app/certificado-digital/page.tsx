import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  MessageSquare,
  FileCheck,
  Lock,
  Clock,
  Building,
  HelpCircle,
  FileWarning,
  Landmark,
  FileSignature,
  ShieldAlert,
} from "lucide-react";
import { LPFooter } from "@/components/layout/lp-footer";
import { Button } from "@/components/ui/button";
import { Accordion, FAQItem } from "@/components/ui/accordion";
import { WhatsAppFloating } from "@/components/ui/whatsapp-floating";
import { HeroEntrance, HeroItem, Reveal, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { NotumGeometricPattern, TechnicalGridOverlay } from "@/components/brand/geometric-pattern";
import { GoogleReviewsSection } from "@/components/brand/google-reviews-section";
import { DeliveryAndInternationalSection } from "@/components/brand/delivery-and-international-section";
import { getWhatsAppLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Certificado Digital e-CNPJ e e-CPF Emitido Hoje | Notum Tecnologia",
  description:
    "Emita ou renove seu certificado digital e-CNPJ ou e-CPF sem fila e sem burocracia. Atendimento direto para todo o Brasil por videoconferência ou presencial em Mesquita - RJ.",
  openGraph: {
    title: "Emita seu Certificado Digital Hoje | Notum Tecnologia",
    description:
      "e-CNPJ e e-CPF sem burocracia para todo o Brasil. Atendimento humanizado e emissão rápida por videoconferência ou em nosso escritório em Mesquita (RJ).",
    url: "https://notumtecnologia.com.br/certificado-digital/",
  },
};

export default function CertificadoDigitalPage() {
  const lpFaqList: FAQItem[] = [
    {
      id: "lp-faq-1",
      question: "É seguro emitir meu certificado digital com a Notum?",
      answer:
        "Totalmente seguro. Nossas emissões obedecem aos mais rigorosos padrões da ICP-Brasil, possuindo plena validade jurídica nacional para emissão de NF-e, acesso aos sistemas da Receita Federal, eSocial, Conectividade Social e assinaturas eletrônicas avançadas.",
    },
    {
      id: "lp-faq-2",
      question: "Quais documentos preciso levar para emitir meu certificado?",
      answer:
        "Para e-CPF: Documento de identidade com foto (RG, CNH) e comprovante de residência. Para e-CNPJ: Contrato Social ou última alteração consolidada, Cartão CNPJ e os documentos do responsável legal cadastrado na Receita. Nossa equipe orienta tudo antes da validação.",
    },
    {
      id: "lp-faq-3",
      question: "Posso fazer a validação sem sair da empresa?",
      answer:
        "Sim! Se você já possui biometria cadastrada na base nacional ou em certificado anterior, a validação pode ser realizada 100% online por videoconferência em poucos minutos.",
    },
    {
      id: "lp-faq-4",
      question: "Quanto tempo leva do pedido até o certificado pronto?",
      answer:
        "Assim que a documentação é recebida e conferida, agendamos a validação de imediato e o certificado fica ativo para emissão no mesmo dia, sem travar o faturamento da sua empresa.",
    },
    {
      id: "lp-faq-5",
      question: "Quanto custa?",
      answer:
        "Oferecemos condições sob medida para e-CNPJ e e-CPF nos modelos A1 (instalado diretamente no computador/servidor) e A3 (em cartão ou token criptográfico). Fale conosco no WhatsApp para tirar dúvidas e receber seu atendimento sem compromisso.",
    },
  ];

  return (
    <div id="top" className="relative min-h-screen bg-brand-petroleum text-white flex flex-col overflow-x-clip selection:bg-brand-sky selection:text-brand-petroleum">
      {/* Top Header Simplificado da LP (Foco em Conversão) */}
      <header className="w-full bg-[#0E171D]/92 backdrop-blur-xl border-b border-white/[0.08] py-3 sm:py-4 px-4 sm:px-6 lg:px-8 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center min-h-[44px] shrink-0 rounded-md">
            <div className="relative h-8 sm:h-9 w-32 sm:w-44 lg:w-48">
              <Image
                src="/brand/logo/logo-horizontal-fundo-escuro.png"
                alt="Notum Tecnologia"
                fill
                priority
                className="object-contain object-left"
              />
            </div>
          </Link>

          <div className="flex items-center gap-3.5 shrink-0">
            <span className="hidden md:inline text-xs text-slate-300 font-medium">
              Dúvidas sobre documentação?
            </span>
            <Button
              href={getWhatsAppLink("Olá! Tenho dúvidas sobre a emissão de certificado digital e gostaria de atendimento.")}
              isExternal
              variant="primary"
              size="sm"
              className="px-3.5 sm:px-4 whitespace-nowrap"
              leftIcon={<MessageSquare className="w-4 h-4" />}
            >
              Falar no WhatsApp
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* =========================================================
            1. HERO SECTION (ASSIMÉTRICO 7/5)
        ========================================================= */}
        <section
          id="hero-section"
          className="relative min-h-[85vh] flex items-center justify-center pt-12 pb-20 sm:pt-20 sm:pb-24 overflow-hidden surface-notum-hero"
        >
          <NotumGeometricPattern opacity={0.05} />
          <TechnicalGridOverlay className="opacity-30" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-center">
              {/* Coluna Texto (7 Colunas) */}
              <HeroEntrance className="lg:col-span-7 space-y-6 text-left">
                <HeroItem>
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-[#111A22]/80 border border-brand-sky/30 text-brand-sky font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] leading-snug">
                    <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>Emissão Rápida e Homologada ICP-Brasil</span>
                  </div>
                </HeroItem>

                <HeroItem>
                  <h1 className="font-display text-[2rem] sm:text-4xl lg:text-[3.25rem] xl:text-[3.7rem] font-semibold tracking-[-0.025em] text-white leading-[1.1] sm:leading-[1.06]">
                    Seu certificado digital, emitido hoje:{" "}
                    <span className="italic font-normal text-brand-sky underline decoration-brand-sky/40 decoration-1 underline-offset-[6px]">
                      sem fila, sem enrolação
                    </span>
                  </h1>
                </HeroItem>

                <HeroItem>
                  <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                    e-CNPJ e e-CPF com validação simples e suporte de quem entende do assunto. A Notum cuida da burocracia para você continuar faturando, emitindo nota e assinando documentos sem travar.
                  </p>
                </HeroItem>

                {/* Bloco de Conversão Direto */}
                <HeroItem>
                  <div className="pt-2 space-y-2 sm:space-y-3">
                    <Button
                      href={getWhatsAppLink("Olá! Preciso emitir meu certificado digital agora (e-CNPJ / e-CPF).")}
                      isExternal
                      variant="primary"
                      size="xl"
                      className="w-full sm:w-auto"
                      rightIcon={<ArrowRight className="w-5 h-5" />}
                    >
                      Emitir meu certificado agora
                    </Button>

                    <div>
                      <a
                        href={getWhatsAppLink("Olá! Já sei qual certificado preciso e gostaria de agilizar pelo WhatsApp.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm sm:text-xs text-brand-sky hover:underline font-medium min-h-[44px] lg:min-h-0 py-2 lg:py-0"
                      >
                        <span>Já sei o que preciso → falar direto no WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </HeroItem>

                {/* Linha de Confiança (Microcopy) */}
                <HeroItem>
                  <div className="pt-4 border-t border-white/[0.08] text-xs text-slate-300 flex flex-col sm:flex-row sm:flex-wrap gap-x-4 gap-y-2">
                    <span className="font-semibold text-white">
                      Escritório em Mesquita (RJ) e atendimento em todo o Brasil
                    </span>
                    <span className="hidden sm:inline text-slate-600">•</span>
                    <span>7 anos de atuação</span>
                    <span className="hidden sm:inline text-slate-600">•</span>
                    <span>Atendimento direto, sem call center</span>
                    <span className="hidden sm:inline text-slate-600">•</span>
                    <span>Videoconferência ou Presencial</span>
                  </div>
                </HeroItem>
              </HeroEntrance>

              {/* Coluna Visual (5 Colunas) — Credencial Técnica Notum (sem bolinhas macOS) */}
              <div className="lg:col-span-5 relative flex justify-center">
                <HeroEntrance delayChildren={0.1} className="relative w-full max-w-md z-10">
                  <HeroItem y={16} duration={0.48}>
                    <div className="relative w-full bg-[#111B22]/95 rounded-2xl border border-brand-sky/30 p-6 sm:p-8 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.85)] backdrop-blur-md space-y-6">
                      {/* Cantoneiras técnicas */}
                      <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-brand-sky/45 pointer-events-none" aria-hidden="true" />
                      <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-brand-sky/45 pointer-events-none" aria-hidden="true" />
                      <span className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-white/15 pointer-events-none" aria-hidden="true" />
                      <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/15 pointer-events-none" aria-hidden="true" />

                      <div className="flex items-center justify-between gap-3 border-b border-white/[0.09] pb-4">
                        <div className="flex items-center gap-2.5">
                          <div className="relative w-6 h-6 shrink-0">
                            <Image
                              src="/brand/logo/simbolo-fundo-escuro.png"
                              alt=""
                              fill
                              sizes="24px"
                              className="object-contain"
                            />
                          </div>
                          <span className="font-mono-tech text-[11px] text-brand-sky font-medium tracking-[0.18em]">
                            CERTIFICADOR NOTUM
                          </span>
                        </div>
                        <span className="w-2 h-2 rounded-full bg-brand-sky" aria-hidden="true" />
                      </div>

                      <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
                        <div className="py-4 flex items-start gap-3.5 transition-colors duration-200 hover:bg-white/[0.02] px-2 -mx-2 rounded-lg">
                          <div className="w-10 h-10 rounded-lg bg-[#15172E] border border-brand-sky/30 flex items-center justify-center text-brand-sky flex-shrink-0">
                            <Lock className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-display font-medium text-white text-base">
                              e-CNPJ A1 / A3
                            </h4>
                            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                              Para empresas, emissão de NF-e e Receita
                            </p>
                          </div>
                        </div>

                        <div className="py-4 flex items-start gap-3.5 transition-colors duration-200 hover:bg-white/[0.02] px-2 -mx-2 rounded-lg">
                          <div className="w-10 h-10 rounded-lg bg-[#15172E] border border-brand-sky/30 flex items-center justify-center text-brand-sky flex-shrink-0">
                            <FileCheck className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-display font-medium text-white text-base">
                              e-CPF A1 / A3
                            </h4>
                            <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                              Para pessoa física, assinaturas e procurações
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-lg bg-brand-sky/[0.08] border border-brand-sky/25 text-center">
                        <span className="font-mono-tech text-[11px] font-medium tracking-[0.12em] uppercase text-brand-sky block">
                          Validação Rápida · Sem Espera em Fila
                        </span>
                      </div>
                    </div>
                  </HeroItem>
                </HeroEntrance>

                {/* Símbolo Sangrando no Fundo */}
                <div
                  className="absolute -right-24 -bottom-16 w-80 h-80 opacity-[0.05] pointer-events-none select-none"
                  aria-hidden="true"
                >
                  <Image
                    src="/brand/logo/simbolo.png"
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 notum-hairline" aria-hidden="true" />
        </section>

        {/* =========================================================
            2. AGITAÇÃO DA DOR: UM CERTIFICADO VENCIDO TRAVA MAIS DO QUE VOCÊ IMAGINA
        ========================================================= */}
        <section className="py-20 sm:py-28 bg-[#0E161B] border-b border-white/[0.08]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl mb-12 sm:mb-16 space-y-4">
              <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-rose-300">
                <span>01</span>
                <span className="w-8 h-px bg-rose-400/50" aria-hidden="true" />
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                <span>Risco Operacional Imediato</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.02em] text-white leading-[1.1]">
                Um certificado vencido trava mais do que você imagina
              </h2>
            </Reveal>

            {/* Grid 2x2 Diagnóstico com ícones contextuais e acento lateral sóbrio */}
            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5" staggerDelay={0.07}>
              {/* Consequência 1 */}
              <StaggerItem className="flex">
                <div className="w-full flex items-start gap-4 p-6 rounded-xl bg-[#141E24] border border-white/[0.08] border-l-2 border-l-rose-400/65 transition-[border-color,background-color] duration-200 ease-out hover:border-white/[0.15] hover:bg-[#17232A]">
                  <div className="p-2.5 rounded-lg bg-rose-500/10 text-rose-300 border border-rose-500/20 flex-shrink-0">
                    <FileWarning className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-rose-300/75 block">
                      01
                    </span>
                    <h4 className="font-display font-medium text-white text-lg">
                      Nota fiscal eletrônica bloqueada
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Sua empresa para de faturar e expedir mercadorias de forma imediata.
                    </p>
                  </div>
                </div>
              </StaggerItem>

              {/* Consequência 2 */}
              <StaggerItem className="flex">
                <div className="w-full flex items-start gap-4 p-6 rounded-xl bg-[#141E24] border border-white/[0.08] border-l-2 border-l-rose-400/65 transition-[border-color,background-color] duration-200 ease-out hover:border-white/[0.15] hover:bg-[#17232A]">
                  <div className="p-2.5 rounded-lg bg-rose-500/10 text-rose-300 border border-rose-500/20 flex-shrink-0">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-rose-300/75 block">
                      02
                    </span>
                    <h4 className="font-display font-medium text-white text-lg">
                      Acesso suspenso a sistemas do governo
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Bloqueio no eSocial, Receita Federal, FGTS e participação em licitações.
                    </p>
                  </div>
                </div>
              </StaggerItem>

              {/* Consequência 3 */}
              <StaggerItem className="flex">
                <div className="w-full flex items-start gap-4 p-6 rounded-xl bg-[#141E24] border border-white/[0.08] border-l-2 border-l-rose-400/65 transition-[border-color,background-color] duration-200 ease-out hover:border-white/[0.15] hover:bg-[#17232A]">
                  <div className="p-2.5 rounded-lg bg-rose-500/10 text-rose-300 border border-rose-500/20 flex-shrink-0">
                    <FileSignature className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-rose-300/75 block">
                      03
                    </span>
                    <h4 className="font-display font-medium text-white text-lg">
                      Assinatura de contratos travada
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Perda de prazos judiciais, contratos societários e fechamento de novos negócios.
                    </p>
                  </div>
                </div>
              </StaggerItem>

              {/* Consequência 4 */}
              <StaggerItem className="flex">
                <div className="w-full flex items-start gap-4 p-6 rounded-xl bg-[#141E24] border border-white/[0.08] border-l-2 border-l-rose-400/65 transition-[border-color,background-color] duration-200 ease-out hover:border-white/[0.15] hover:bg-[#17232A]">
                  <div className="p-2.5 rounded-lg bg-rose-500/10 text-rose-300 border border-rose-500/20 flex-shrink-0">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-rose-300/75 block">
                      04
                    </span>
                    <h4 className="font-display font-medium text-white text-lg">
                      Movimentação bancária PJ bloqueada
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Impossibilidade de validar transações em bancos que exigem certificado digital ativo.
                    </p>
                  </div>
                </div>
              </StaggerItem>
            </StaggerGroup>

            {/* Fechamento com CTA */}
            <Reveal delay={0.08} className="mt-12 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <p className="text-sm sm:text-base text-slate-300 font-normal max-w-xl leading-relaxed">
                Quanto mais você adia, maior o risco de precisar resolver isso correndo, sem tempo para escolher com calma.
              </p>
              <Button
                href={getWhatsAppLink("Olá! Meu certificado está vencido/vencendo e preciso resolver agora.")}
                isExternal
                variant="primary"
                size="lg"
                className="w-full sm:w-auto shrink-0"
              >
                Resolver isso agora
              </Button>
            </Reveal>
          </div>
        </section>

        {/* =========================================================
            3. COMO FUNCIONA (TIMELINE CONECTADA EM 4 PASSOS)
        ========================================================= */}
        <section className="py-20 sm:py-28 lg:py-36 bg-brand-petroleum relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl mb-14 sm:mb-20 space-y-4">
              <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-brand-sky">
                <span>02</span>
                <span className="w-8 h-px bg-brand-sky/45" aria-hidden="true" />
                <span>Processo Transparente</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-semibold tracking-[-0.02em] text-white leading-[1.08]">
                Do primeiro contato ao certificado em mãos, sem mistério
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Sem filas e sem jargões burocráticos. Você sabe exatamente o que está acontecendo em cada etapa.
              </p>
            </Reveal>

            {/* Timeline Horizontal Conectada no Desktop / Vertical no Mobile */}
            <div className="relative">
              {/* Linha conectora horizontal no desktop */}
              <div
                className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-gradient-to-r from-brand-sky/50 via-white/[0.14] to-brand-sky/50 pointer-events-none"
                aria-hidden="true"
              />

              <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative" staggerDelay={0.08}>
                {/* Passo 1 */}
                <StaggerItem className="flex">
                  <div className="relative w-full flex flex-col space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-12 h-12 rounded-lg bg-[#141C2B] border border-brand-sky/50 flex items-center justify-center font-display text-xl font-medium text-brand-sky shrink-0">
                        01
                      </span>
                    </div>
                    <div className="p-6 rounded-xl bg-[#141F27] border border-brand-sky/30 flex-1 space-y-2.5">
                      <h3 className="font-display text-lg sm:text-xl font-medium text-white leading-snug">
                        Você fala com a Notum e diz o que precisa
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        Sem formulário longo, sem robô: atendimento direto com quem resolve.
                      </p>
                    </div>
                  </div>
                </StaggerItem>

                {/* Passo 2 */}
                <StaggerItem className="flex">
                  <div className="relative w-full flex flex-col space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-12 h-12 rounded-lg bg-[#111A20] border border-white/[0.15] flex items-center justify-center font-display text-xl font-medium text-slate-300 shrink-0">
                        02
                      </span>
                    </div>
                    <div className="p-6 rounded-xl bg-[#121C22] border border-white/[0.08] flex-1 space-y-2.5">
                      <h3 className="font-display text-lg sm:text-xl font-medium text-white leading-snug">
                        Você envia os documentos
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        Lista simples e objetiva: avisamos exatamente o que falta para não perder tempo.
                      </p>
                    </div>
                  </div>
                </StaggerItem>

                {/* Passo 3 */}
                <StaggerItem className="flex">
                  <div className="relative w-full flex flex-col space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-12 h-12 rounded-lg bg-[#111A20] border border-white/[0.15] flex items-center justify-center font-display text-xl font-medium text-slate-300 shrink-0">
                        03
                      </span>
                    </div>
                    <div className="p-6 rounded-xl bg-[#121C22] border border-white/[0.08] flex-1 space-y-2.5">
                      <h3 className="font-display text-lg sm:text-xl font-medium text-white leading-snug">
                        Você faz a validação
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        Presencial ou por videoconferência, o que for mais rápido e cômodo para você.
                      </p>
                    </div>
                  </div>
                </StaggerItem>

                {/* Passo 4 */}
                <StaggerItem className="flex">
                  <div className="relative w-full flex flex-col space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-12 h-12 rounded-lg bg-brand-sky text-[#0C161B] border border-brand-sky flex items-center justify-center font-display text-xl font-semibold shrink-0">
                        04
                      </span>
                    </div>
                    <div className="p-6 rounded-xl bg-[#141D2A] border border-brand-sky/40 flex-1 space-y-2.5">
                      <h3 className="font-display text-lg sm:text-xl font-medium text-white leading-snug">
                        Seu certificado está pronto para uso
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        Emitido e validado, sem pendência para você resolver depois. Pronto para operar.
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              </StaggerGroup>
            </div>
          </div>
        </section>

        {/* =========================================================
            4. O QUE MUDA QUANDO VOCÊ EMITE COM A NOTUM
        ========================================================= */}
        <section className="relative py-20 sm:py-28 lg:py-32 surface-notum-band border-t border-b border-white/[0.08] text-white overflow-hidden">
          <div
            className="absolute -right-20 -bottom-20 w-72 h-72 sm:w-96 sm:h-96 opacity-[0.05] pointer-events-none select-none"
            aria-hidden="true"
          >
            <Image
              src="/brand/logo/simbolo.png"
              alt=""
              fill
              className="object-contain"
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 space-y-12">
            <Reveal className="max-w-3xl space-y-4">
              <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-brand-sky">
                <span>03</span>
                <span className="w-8 h-px bg-brand-sky/45" aria-hidden="true" />
                <span>Diferencial Notum</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-semibold tracking-[-0.02em] text-white leading-[1.08]">
                O que muda quando você emite com a Notum
              </h2>
            </Reveal>

            {/* 3 Diferenciais em Faixa Editorial + Bloco Institucional de Solidez */}
            <div className="space-y-8">
              <StaggerGroup
                className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-white/[0.12] divide-y md:divide-y-0 md:divide-x divide-white/[0.1]"
                staggerDelay={0.07}
              >
                {/* Item 1 */}
                <StaggerItem className="flex">
                  <div className="w-full py-7 md:py-8 md:px-7 first:md:pl-0 last:md:pr-0 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs tracking-[0.18em] text-brand-sky">01</span>
                      <CheckCircle2 className="w-4 h-4 text-brand-sky/80" aria-hidden="true" />
                    </div>
                    <h4 className="font-display font-medium text-xl text-white">Atendimento Direto</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Você fala com quem resolve, não com um script engessado de call center.
                    </p>
                  </div>
                </StaggerItem>

                {/* Item 2 */}
                <StaggerItem className="flex">
                  <div className="w-full py-7 md:py-8 md:px-7 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs tracking-[0.18em] text-brand-sky">02</span>
                      <CheckCircle2 className="w-4 h-4 text-brand-sky/80" aria-hidden="true" />
                    </div>
                    <h4 className="font-display font-medium text-xl text-white">Processo Transparente</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Você sabe em que etapa está, sem &quot;aguarde o retorno indefinido&quot;.
                    </p>
                  </div>
                </StaggerItem>

                {/* Item 3 */}
                <StaggerItem className="flex">
                  <div className="w-full py-7 md:py-8 md:px-7 md:pr-0 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs tracking-[0.18em] text-brand-sky">03</span>
                      <CheckCircle2 className="w-4 h-4 text-brand-sky/80" aria-hidden="true" />
                    </div>
                    <h4 className="font-display font-medium text-xl text-white">Suporte Pós-Emissão</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Se algo precisar de ajuste ou instalação, você não vira só mais um ticket esquecido.
                    </p>
                  </div>
                </StaggerItem>
              </StaggerGroup>

              {/* Item 4 (Destaque Institucional Full-Width) */}
              <Reveal delay={0.08}>
                <div className="relative rounded-xl bg-[#111827]/95 p-6 sm:p-8 border border-brand-sky/35 shadow-[0_24px_56px_-24px_rgba(0,0,0,0.8)] flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
                  <div className="max-w-3xl space-y-2.5">
                    <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-medium uppercase tracking-[0.18em] text-brand-sky">
                      <Building className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>Solidez e Experiência</span>
                    </div>
                    <h4 className="font-display font-medium text-2xl sm:text-[1.75rem] text-white">
                      7 anos de atuação no mercado
                    </h4>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      Com 7 anos de atuação no ramo, escritório físico em Mesquita (RJ) e atendimento online para todo o Brasil, a Notum entrega segurança jurídica comprovada por quem conhece o mercado corporativo.
                    </p>
                  </div>
                  <div className="lg:pl-8 lg:border-l lg:border-white/[0.1] font-mono-tech text-xs sm:text-sm text-brand-sky shrink-0">
                    CNPJ: 02.765.891/0001-00
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* =========================================================
            5. ATENDIMENTO DELIVERY E ATENDIMENTO NO EXTERIOR
        ========================================================= */}
        <DeliveryAndInternationalSection
          id="atendimento-delivery-exterior"
          internationalId="atendimento-exterior"
          deliveryWhatsappMessage="Olá! Vi a página de Certificado Digital da Notum e gostaria de agendar o Atendimento Delivery."
          internationalWhatsappMessage="Olá! Vi a página de Certificado Digital da Notum e gostaria de falar sobre o atendimento presencial no exterior."
        />

        {/* =========================================================
            6. PROVA SOCIAL & AVALIAÇÕES GOOGLE 5 ESTRELAS
        ========================================================= */}
        <GoogleReviewsSection
          id="avaliacoes"
          title="Quem emite certificado na Notum avalia com 5 estrelas"
          subtitle="Veja o que clientes reais, contadores e empresários comentam publicamente sobre nossa agilidade e suporte no Google."
          whatsappMessage="Olá! Vi as avaliações 5 estrelas da Notum no Google e gostaria de emitir meu Certificado Digital."
        />

        {/* =========================================================
            7. PERGUNTAS FREQUENTES (COMPOSIÇÃO EDITORIAL 4/8)
        ========================================================= */}
        <section className="py-20 sm:py-28 lg:py-36 bg-brand-petroleum">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <Reveal className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
                <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-brand-sky">
                  <span>07</span>
                  <span className="w-8 h-px bg-brand-sky/45" aria-hidden="true" />
                  <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Elimine suas Dúvidas</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white leading-[1.1]">
                  Perguntas frequentes
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Segurança, prazos e modalidades de atendimento.
                </p>
              </Reveal>

              <div className="lg:col-span-8">
                <Accordion items={lpFaqList} defaultOpenId="lp-faq-1" />
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            8. CTA FINAL (REVERSÃO DE RISCO E WHATSAPP DIRETO)
        ========================================================= */}
        <section
          id="final-cta-section"
          className="relative py-20 sm:py-28 lg:py-32 surface-notum-cta border-t border-white/[0.08] text-white overflow-hidden"
        >
          <NotumGeometricPattern opacity={0.05} />
          <div
            className="absolute -right-16 -bottom-16 w-72 h-72 sm:w-96 sm:h-96 opacity-[0.05] pointer-events-none select-none"
            aria-hidden="true"
          >
            <Image
              src="/brand/logo/simbolo.png"
              alt=""
              fill
              className="object-contain"
            />
          </div>

          <Reveal className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10" y={18}>
            <div className="relative rounded-2xl border border-white/[0.1] bg-[#0E161C]/65 backdrop-blur-md p-8 sm:p-12 lg:p-14 text-left space-y-6 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.85)]">
              <span className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t border-l border-brand-sky/45 pointer-events-none" aria-hidden="true" />
              <span className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t border-r border-brand-sky/45 pointer-events-none" aria-hidden="true" />
              <span className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b border-l border-white/15 pointer-events-none" aria-hidden="true" />
              <span className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b border-r border-white/15 pointer-events-none" aria-hidden="true" />

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-brand-sky/[0.08] border border-brand-sky/30 text-brand-sky font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em]">
                <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                <span>Evite o bloqueio fiscal</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-semibold tracking-[-0.02em] text-white leading-[1.1] max-w-2xl">
                Não espere seu certificado vencer para agir
              </h2>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Fale com a Notum agora e resolva isso ainda hoje, antes que vire um problema maior do que precisava ser.
              </p>

              <div className="pt-2">
                <Button
                  href={getWhatsAppLink("Olá! Quero emitir meu certificado digital com a Notum agora.")}
                  isExternal
                  variant="primary"
                  size="xl"
                  className="w-full sm:w-auto"
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                >
                  Quero emitir meu certificado agora
                </Button>
              </div>

              <p className="font-mono-tech text-[11px] tracking-[0.04em] text-slate-400 italic pt-1">
                Atendimento sem compromisso: você só decide depois de saber exatamente o que precisa.
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <LPFooter />
      <WhatsAppFloating message="Olá! Vim pela página de Certificado Digital da Notum e gostaria de emitir meu certificado." />
    </div>
  );
}
