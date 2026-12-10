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
  Video,
  Lock,
  Clock,
  Building,
  HelpCircle,
} from "lucide-react";
import { LPFooter } from "@/components/layout/lp-footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, FAQItem } from "@/components/ui/accordion";
import { WhatsAppFloating } from "@/components/ui/whatsapp-floating";
import { HeroEntrance, HeroItem, Reveal, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { NotumGeometricPattern, TechnicalGridOverlay } from "@/components/brand/geometric-pattern";
import { GoogleReviewsSection } from "@/components/brand/google-reviews-section";
import { FounderSection } from "@/components/brand/founder-section";
import { InternationalAttendanceSection } from "@/components/brand/international-attendance-section";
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
    <div className="relative min-h-screen bg-brand-petroleum text-white flex flex-col overflow-x-clip selection:bg-brand-sky selection:text-brand-petroleum">
      {/* Top Header Simplificado da LP (Foco em Conversão) */}
      <header className="w-full bg-brand-petroleum/90 backdrop-blur-md border-b border-brand-slate/20 py-3 sm:py-4 px-4 sm:px-6 lg:px-8 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center min-h-[44px] shrink-0">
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

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline text-xs text-gray-300 font-medium">
              Dúvidas sobre documentação?
            </span>
            <Button
              href={getWhatsAppLink("Olá! Tenho dúvidas sobre a emissão de certificado digital e gostaria de atendimento.")}
              isExternal
              variant="primary"
              size="sm"
              className="px-3 sm:px-3.5 whitespace-nowrap"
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
          className="relative min-h-[85vh] flex items-center justify-center pt-10 pb-16 sm:pt-16 sm:pb-20 overflow-hidden bg-gradient-brand-subtle"
        >
          {/* Textura Notum e Grid Técnico */}
          <NotumGeometricPattern opacity={0.12} />
          <TechnicalGridOverlay />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 items-center">
              {/* Coluna Texto (7 Colunas) */}
              <HeroEntrance className="lg:col-span-7 space-y-6 text-left">
                <HeroItem>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-sky/15 border border-brand-sky/40 text-brand-sky text-xs font-bold uppercase tracking-wider leading-snug">
                    <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                    <span>Emissão Rápida e Homologada ICP-Brasil</span>
                  </div>
                </HeroItem>

                <HeroItem>
                  <h1 className="text-[1.75rem] sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.14] sm:leading-[1.12]">
                    Seu certificado digital, emitido hoje:{" "}
                    <span className="text-brand-sky underline decoration-brand-sky/40 underline-offset-4">
                      sem fila, sem enrolação
                    </span>
                  </h1>
                </HeroItem>

                <HeroItem>
                  <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl">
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
                  <div className="pt-4 border-t border-brand-slate/20 text-xs text-gray-300 flex flex-col sm:flex-row sm:flex-wrap gap-x-4 gap-y-2">
                    <span className="font-semibold text-white">
                      Escritório em Mesquita (RJ) e atendimento em todo o Brasil
                    </span>
                    <span className="hidden sm:inline text-brand-slate">•</span>
                    <span>7 anos de atuação</span>
                    <span className="hidden sm:inline text-brand-slate">•</span>
                    <span>Atendimento direto, sem call center</span>
                    <span className="hidden sm:inline text-brand-slate">•</span>
                    <span>Videoconferência ou Presencial</span>
                  </div>
                </HeroItem>
              </HeroEntrance>

              {/* Coluna Visual (5 Colunas) - Lupa em Traço Fino Sangrando */}
              <div className="lg:col-span-5 relative flex justify-center">
                <HeroEntrance delayChildren={0.1} className="relative w-full max-w-md z-10">
                  <HeroItem y={16} duration={0.48}>
                    <div className="relative w-full bg-brand-petroleum-card/90 rounded-2xl border border-brand-sky/40 p-5 sm:p-8 shadow-2xl backdrop-blur-md space-y-5 sm:space-y-6">
                      <div className="flex items-center justify-between gap-2 border-b border-brand-slate/20 pb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-400" />
                          <div className="w-3 h-3 rounded-full bg-yellow-400" />
                          <div className="w-3 h-3 rounded-full bg-green-400" />
                        </div>
                        <span className="text-[11px] font-mono text-brand-sky font-semibold tracking-wider">
                          CERTIFICADOR NOTUM
                        </span>
                      </div>

                      <div className="space-y-3">
                        <div className="p-4 rounded-xl bg-brand-navy border border-brand-sky/30 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-sky/55 hover:shadow-lg hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                          <div className="flex items-center gap-3">
                            <Lock className="w-5 h-5 text-brand-sky flex-shrink-0" />
                            <div>
                              <h4 className="font-bold text-white text-sm">e-CNPJ A1 / A3</h4>
                              <p className="text-xs text-gray-300">Para empresas, emissão de NF-e e Receita</p>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 rounded-xl bg-brand-navy border border-brand-sky/30 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-sky/55 hover:shadow-lg hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                          <div className="flex items-center gap-3">
                            <FileCheck className="w-5 h-5 text-brand-sky flex-shrink-0" />
                            <div>
                              <h4 className="font-bold text-white text-sm">e-CPF A1 / A3</h4>
                              <p className="text-xs text-gray-300">Para pessoa física, assinaturas e procurações</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-lg bg-brand-sky/10 border border-brand-sky/30 text-center">
                        <span className="text-xs font-semibold text-brand-sky block">
                          Validação Rápida · Sem Espera em Fila
                        </span>
                      </div>
                    </div>
                  </HeroItem>
                </HeroEntrance>

                {/* Símbolo Sangrando no Fundo */}
                <div
                  className="absolute -right-24 -bottom-16 w-80 h-80 opacity-[0.06] pointer-events-none select-none"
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
        </section>

        {/* =========================================================
            2. AGITAÇÃO DA DOR: UM CERTIFICADO VENCIDO TRAVA MAIS DO QUE VOCÊ IMAGINA
        ========================================================= */}
        <section className="py-16 sm:py-24 bg-[#141e23] border-t border-b border-brand-slate/20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-300 bg-red-950/40 px-3 py-1 rounded border border-red-800/40">
                <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span>Risco Operacional Imediato</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                Um certificado vencido trava mais do que você imagina
              </h2>
            </Reveal>

            {/* Grid 2x2 de Consequências */}
            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5" staggerDelay={0.07}>
              {/* Consequência 1 */}
              <StaggerItem className="flex">
                <div className="w-full flex items-start gap-4 p-5 sm:p-6 rounded-xl bg-brand-petroleum-card border border-brand-slate/30 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-slate/60 hover:shadow-xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="p-2.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 flex-shrink-0">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base mb-1">
                      Nota fiscal eletrônica bloqueada
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Sua empresa para de faturar e expedir mercadorias de forma imediata.
                    </p>
                  </div>
                </div>
              </StaggerItem>

              {/* Consequência 2 */}
              <StaggerItem className="flex">
                <div className="w-full flex items-start gap-4 p-5 sm:p-6 rounded-xl bg-brand-petroleum-card border border-brand-slate/30 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-slate/60 hover:shadow-xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="p-2.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 flex-shrink-0">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base mb-1">
                      Acesso suspenso a sistemas do governo
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Bloqueio no eSocial, Receita Federal, FGTS e participação em licitações.
                    </p>
                  </div>
                </div>
              </StaggerItem>

              {/* Consequência 3 */}
              <StaggerItem className="flex">
                <div className="w-full flex items-start gap-4 p-5 sm:p-6 rounded-xl bg-brand-petroleum-card border border-brand-slate/30 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-slate/60 hover:shadow-xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="p-2.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 flex-shrink-0">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base mb-1">
                      Assinatura de contratos travada
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Perda de prazos judiciais, contratos societários e fechamento de novos negócios.
                    </p>
                  </div>
                </div>
              </StaggerItem>

              {/* Consequência 4 */}
              <StaggerItem className="flex">
                <div className="w-full flex items-start gap-4 p-5 sm:p-6 rounded-xl bg-brand-petroleum-card border border-brand-slate/30 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-slate/60 hover:shadow-xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="p-2.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 flex-shrink-0">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base mb-1">
                      Movimentação bancária PJ bloqueada
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Impossibilidade de validar transações em bancos que exigem certificado digital ativo.
                    </p>
                  </div>
                </div>
              </StaggerItem>
            </StaggerGroup>

            {/* Fechamento com CTA */}
            <Reveal delay={0.08} className="mt-10 sm:mt-12 text-center space-y-4 max-w-xl mx-auto">
              <p className="text-sm sm:text-base text-gray-300 font-medium">
                Quanto mais você adia, maior o risco de precisar resolver isso correndo, sem tempo para escolher com calma.
              </p>
              <Button
                href={getWhatsAppLink("Olá! Meu certificado está vencido/vencendo e preciso resolver agora.")}
                isExternal
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Resolver isso agora
              </Button>
            </Reveal>
          </div>
        </section>

        {/* =========================================================
            3. COMO FUNCIONA (TIMELINE CONECTADA EM 4 PASSOS)
        ========================================================= */}
        <section className="py-16 sm:py-24 lg:py-32 bg-brand-petroleum relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-20 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                Processo Transparente
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                Do primeiro contato ao certificado em mãos, sem mistério
              </h2>
              <p className="text-base sm:text-lg text-gray-300">
                Sem filas e sem jargões burocráticos. Você sabe exatamente o que está acontecendo em cada etapa.
              </p>
            </Reveal>

            {/* Timeline Horizontal no Desktop / Vertical no Mobile */}
            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative" staggerDelay={0.08}>
              {/* Passo 1 */}
              <StaggerItem className="flex">
                <div className="relative w-full flex flex-col p-6 rounded-2xl bg-brand-petroleum-card border border-brand-sky/40 space-y-4 shadow-lg transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/70 hover:shadow-2xl hover:shadow-brand-sky/10 motion-reduce:hover:translate-y-0">
                  <div className="text-4xl font-extrabold text-brand-sky">01</div>
                  <h3 className="text-lg font-bold text-white">
                    Você fala com a Notum e diz o que precisa
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Sem formulário longo, sem robô: atendimento direto com quem resolve.
                  </p>
                </div>
              </StaggerItem>

              {/* Passo 2 */}
              <StaggerItem className="flex">
                <div className="relative w-full flex flex-col p-6 rounded-2xl bg-brand-petroleum-card border border-brand-slate/30 space-y-4 shadow-lg transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/45 hover:shadow-2xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="text-4xl font-extrabold text-brand-slate">02</div>
                  <h3 className="text-lg font-bold text-white">
                    Você envia os documentos
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Lista simples e objetiva: avisamos exatamente o que falta para não perder tempo.
                  </p>
                </div>
              </StaggerItem>

              {/* Passo 3 */}
              <StaggerItem className="flex">
                <div className="relative w-full flex flex-col p-6 rounded-2xl bg-brand-petroleum-card border border-brand-slate/30 space-y-4 shadow-lg transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/45 hover:shadow-2xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="text-4xl font-extrabold text-brand-slate">03</div>
                  <h3 className="text-lg font-bold text-white">
                    Você faz a validação
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Presencial ou por videoconferência, o que for mais rápido e cômodo para você.
                  </p>
                </div>
              </StaggerItem>

              {/* Passo 4 */}
              <StaggerItem className="flex">
                <div className="relative w-full flex flex-col p-6 rounded-2xl bg-brand-petroleum-card border border-brand-sky/40 space-y-4 shadow-lg bg-gradient-to-b from-[#1e3440] to-brand-petroleum-card transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/70 hover:shadow-2xl hover:shadow-brand-sky/10 motion-reduce:hover:translate-y-0">
                  <div className="text-4xl font-extrabold text-brand-sky">04</div>
                  <h3 className="text-lg font-bold text-white">
                    Seu certificado está pronto para uso
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Emitido e validado, sem pendência para você resolver depois. Pronto para operar.
                  </p>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>

        {/* =========================================================
            4. O QUE MUDA QUANDO VOCÊ EMITE COM A NOTUM (GRADIENTE + GRID ASSIMÉTRICO)
        ========================================================= */}
        <section className="relative py-16 sm:py-24 bg-gradient-brand text-white overflow-hidden">
          {/* Lupa ao fundo */}
          <div
            className="absolute -right-20 -bottom-20 w-64 h-64 sm:w-96 sm:h-96 opacity-10 pointer-events-none select-none"
            aria-hidden="true"
          >
            <Image
              src="/brand/logo/simbolo.png"
              alt=""
              fill
              className="object-contain"
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            <Reveal className="max-w-3xl mb-10 sm:mb-16 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-sky bg-brand-navy/60 px-3 py-1 rounded border border-brand-sky/30">
                Diferencial Notum
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                O que muda quando você emite com a Notum
              </h2>
            </Reveal>

            {/* Grid Assimétrico: 1 col mobile, 2x2 tablet, 3 cols + destaque full-width no desktop */}
            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6" staggerDelay={0.07}>
              {/* Item 1 */}
              <StaggerItem className="flex">
                <div className="w-full bg-brand-navy/85 rounded-xl p-6 border border-brand-sky/20 backdrop-blur-sm space-y-3 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/50 hover:shadow-xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="w-10 h-10 rounded-lg bg-brand-sky/15 flex items-center justify-center text-brand-sky font-bold">
                    ✓
                  </div>
                  <h4 className="font-bold text-lg text-white">Atendimento Direto</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Você fala com quem resolve, não com um script engessado de call center.
                  </p>
                </div>
              </StaggerItem>

              {/* Item 2 */}
              <StaggerItem className="flex">
                <div className="w-full bg-brand-navy/85 rounded-xl p-6 border border-brand-sky/20 backdrop-blur-sm space-y-3 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/50 hover:shadow-xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="w-10 h-10 rounded-lg bg-brand-sky/15 flex items-center justify-center text-brand-sky font-bold">
                    ✓
                  </div>
                  <h4 className="font-bold text-lg text-white">Processo Transparente</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Você sabe em que etapa está, sem &quot;aguarde o retorno indefinido&quot;.
                  </p>
                </div>
              </StaggerItem>

              {/* Item 3 */}
              <StaggerItem className="flex">
                <div className="w-full bg-brand-navy/85 rounded-xl p-6 border border-brand-sky/20 backdrop-blur-sm space-y-3 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/50 hover:shadow-xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="w-10 h-10 rounded-lg bg-brand-sky/15 flex items-center justify-center text-brand-sky font-bold">
                    ✓
                  </div>
                  <h4 className="font-bold text-lg text-white">Suporte Pós-Emissão</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Se algo precisar de ajuste ou instalação, você não vira só mais um ticket esquecido.
                  </p>
                </div>
              </StaggerItem>

              {/* Item 4 (Destaque Quebrando a Simetria: Full-width no Desktop sem buracos no grid) */}
              <StaggerItem className="lg:col-span-3 flex">
                <div className="w-full bg-gradient-to-r from-brand-navy to-[#182d38] rounded-xl p-6 sm:p-8 border-2 border-brand-sky/50 shadow-xl space-y-3 lg:space-y-0 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-8 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/75 hover:shadow-2xl hover:shadow-black/35 motion-reduce:hover:translate-y-0">
                  <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-brand-sky/20 text-brand-sky text-xs font-bold uppercase tracking-wider mb-2">
                      <Building className="w-4 h-4 flex-shrink-0" />
                      <span>Solidez e Experiência</span>
                    </div>
                    <h4 className="font-bold text-xl sm:text-2xl text-white">
                      7 anos de atuação no mercado
                    </h4>
                    <p className="text-sm text-gray-200 leading-relaxed mt-2">
                      Com 7 anos de atuação no ramo, escritório físico em Mesquita (RJ) e atendimento online para todo o Brasil, a Notum entrega segurança jurídica comprovada por quem conhece o mercado corporativo.
                    </p>
                  </div>
                  <div className="pt-2 lg:pt-0 text-xs font-mono text-brand-sky shrink-0">
                    CNPJ: 02.765.891/0001-00
                  </div>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>

        {/* =========================================================
            5. QUEM RESPONDE PELO SEU CERTIFICADO (VINICIUS CARPES)
        ========================================================= */}
        <FounderSection
          id="vinicius-carpes"
          imageLayout="left"
          eyebrow="Quem responde pelo seu certificado"
          title="Por trás da Notum Digital: atendimento direto com quem entende e assume a responsabilidade"
          lead="À frente da Notum Digital, Vinicius Carpes conduz uma operação pensada para resolver, sem robôs, sem fila de espera e sem empurrar o seu problema para outro setor."
          paragraphs={[
            "Emitir ou renovar um certificado digital quase sempre acontece em um momento de urgência: uma nota fiscal parada, um contrato aguardando assinatura ou um prazo contábil que não pode esperar. Na Notum Digital, você não fica preso a um atendimento engessado de call center. Aqui, você fala com uma equipe liderada de perto por quem domina cada etapa da validação.",
            "Com 7 anos de atuação no ramo, escritório físico em Mesquita (RJ) e atendimento por videoconferência para todo o Brasil, a Notum une rigor técnico e clareza do início ao fim. Da conferência dos documentos ao certificado funcionando no seu sistema, o compromisso de Vinicius Carpes é direto: transparência total para manter sua empresa operando sem travas.",
          ]}
          quote="Certificado digital não pode ser uma dor de cabeça burocrática. Nosso papel é orientar com clareza, validar com agilidade e garantir que você saia operando com segurança."
          highlights={[
            {
              label: "Liderança presente",
              description: "Acompanhamento próximo da equipe e do padrão de qualidade em cada emissão.",
            },
            {
              label: "Todo o Brasil",
              description: "Emissão por videoconferência em todo o país ou presencial no escritório em Mesquita (RJ).",
            },
            {
              label: "Suporte pós-emissão",
              description: "Orientação objetiva na instalação e no uso, sem deixar o cliente na mão.",
            },
          ]}
          ctaLabel="Falar com a equipe da Notum"
          whatsappMessage="Olá! Vi a página de Certificado Digital da Notum Digital e gostaria de falar com a equipe do Vinicius Carpes."
        />

        {/* =========================================================
            5.5. ATENDIMENTO NO EXTERIOR
        ========================================================= */}
        <InternationalAttendanceSection
          id="atendimento-exterior"
          whatsappMessage="Olá! Vi a página de Certificado Digital da Notum e gostaria de falar sobre o atendimento presencial no exterior."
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
            7. PERGUNTAS FREQUENTES (COLUNA ÚNICA MAX-W-3XL)
        ========================================================= */}
        <section className="py-16 sm:py-24 lg:py-32 bg-brand-petroleum">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-10 sm:mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-sky">
                <HelpCircle className="w-4 h-4" />
                <span>Elimine suas Dúvidas</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Perguntas frequentes
              </h2>
              <p className="text-base text-gray-300">
                Segurança, prazos e modalidades de atendimento.
              </p>
            </Reveal>

            <Accordion items={lpFaqList} defaultOpenId="lp-faq-1" />
          </div>
        </section>

        {/* =========================================================
            8. CTA FINAL (REVERSÃO DE RISCO E WHATSAPP DIRETO)
        ========================================================= */}
        <section
          id="final-cta-section"
          className="relative py-16 sm:py-24 lg:py-32 bg-gradient-brand text-white overflow-hidden"
        >
          <NotumGeometricPattern opacity={0.15} />

          <Reveal className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-left z-10 space-y-6" y={18}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-navy/70 border border-brand-sky/40 text-brand-sky text-xs font-bold uppercase tracking-wider">
              <Clock className="w-4 h-4 flex-shrink-0" />
              <span>Evite o bloqueio fiscal</span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Não espere seu certificado vencer para agir
            </h2>

            <p className="text-base sm:text-xl text-gray-200 leading-relaxed">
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

            <p className="text-xs text-gray-300 italic pt-1">
              Atendimento sem compromisso: você só decide depois de saber exatamente o que precisa.
            </p>
          </Reveal>
        </section>
      </main>

      <LPFooter />
      <WhatsAppFloating message="Olá! Vim pela página de Certificado Digital da Notum e gostaria de emitir meu certificado." />
    </div>
  );
}
