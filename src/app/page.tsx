import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  KeyRound,
  Truck,
  CheckCircle2,
  Lock,
  Search,
  ArrowRight,
  MessageSquare,
  Clock,
  Building2,
  Users,
  Award,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, FAQItem } from "@/components/ui/accordion";
import { WhatsAppFloating } from "@/components/ui/whatsapp-floating";
import { HeroEntrance, HeroItem, Reveal, StaggerGroup, StaggerItem } from "@/components/ui/motion";
import { NotumGeometricPattern, TechnicalGridOverlay } from "@/components/brand/geometric-pattern";
import { GoogleReviewsSection } from "@/components/brand/google-reviews-section";
import { FounderSection } from "@/components/brand/founder-section";
import { HeroAuthorityCard } from "@/components/brand/hero-authority-card";
import { AboutSymbolCard } from "@/components/brand/about-symbol-card";
import { getWhatsAppLink } from "@/lib/utils";

export default function HomePage() {
  const faqList: FAQItem[] = [
    {
      id: 1,
      question: "Quais documentos preciso levar para emitir meu certificado digital?",
      answer:
        "Para e-CPF: Documento de identificação oficial com foto (RG, CNH ou DNI) e comprovante de residência recente. Para e-CNPJ: Contrato Social/Estatuto da empresa e última alteração, Cartão CNPJ e documentos pessoais do responsável legal perante a Receita Federal. Nossa equipe orienta passo a passo.",
    },
    {
      id: 2,
      question: "Quanto tempo leva para emitir um certificado?",
      answer:
        "O processo de emissão e validação é realizado no mesmo dia após o envio e conferência da documentação básica, permitindo que você volte a operar rapidamente sem travar emissões fiscais.",
    },
    {
      id: 3,
      question: "O certificado pode ser emitido remotamente (videoconferência)?",
      answer:
        "Sim! Caso você já possua biometria cadastrada (CNH ou certificado anterior) ou se enquadre nos requisitos das normas ICP-Brasil, a validação pode ser feita 100% por videoconferência com total segurança jurídica.",
    },
    {
      id: 4,
      question: "Como funcionam o Controle de Uso de Certificado e o Atendimento Delivery?",
      answer:
        "Com o Controle de Uso de Certificado, você acompanha quem utiliza seu certificado digital e quando ele é acionado, garantindo mais segurança. Já no Atendimento Delivery, nossa equipe vai até a sua empresa ou residência, sem você precisar se deslocar.",
    },
  ];

  return (
    <div className="relative min-h-screen bg-brand-petroleum text-white flex flex-col overflow-x-clip">
      <Navbar />

      <main className="flex-grow">
        {/* =========================================================
            1. HERO SECTION
        ========================================================= */}
        <section
          id="hero-section"
          className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-gradient-brand-subtle"
        >
          {/* Background Textures */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#131b2c]/70 via-[#18242A]/25 to-[#131b2c]/45 pointer-events-none"
            aria-hidden="true"
          />
          <NotumGeometricPattern opacity={0.16} />
          <TechnicalGridOverlay className="opacity-25" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Coluna Texto (7 Colunas no Desktop) */}
              <HeroEntrance className="lg:col-span-7 space-y-6 text-left">
                {/* Badge de Autoridade */}
                <HeroItem>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-navy/60 border border-brand-sky/30 text-brand-sky text-xs font-semibold uppercase tracking-wider leading-snug backdrop-blur-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-sky flex-shrink-0" aria-hidden="true" />
                    <span>7 anos de atuação · Mesquita (RJ) e todo o Brasil</span>
                  </div>
                </HeroItem>

                {/* H1 Principal */}
                <HeroItem>
                  <h1 className="text-[2rem] sm:text-5xl lg:text-[3.4rem] xl:text-[3.75rem] font-extrabold tracking-tight text-white leading-[1.1] sm:leading-[1.08]">
                    Certificação, tecnologia e{" "}
                    <span className="text-brand-sky">confiança</span>{" "}
                    para o seu negócio
                  </h1>
                </HeroItem>

                {/* Subtítulo Parágrafo */}
                <HeroItem>
                  <p className="text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed">
                    A Notum Tecnologia une certificação digital, controle de uso de certificado e atendimento delivery em um único parceiro confiável para empresas que não podem errar.
                  </p>
                </HeroItem>

                {/* Ações de Conversão */}
                <HeroItem>
                  <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                    <Button
                      href={getWhatsAppLink("Olá! Gostaria de falar com um especialista da Notum Tecnologia.")}
                      isExternal
                      variant="primary"
                      size="lg"
                      className="rounded-xl font-bold lg:px-5 xl:px-7 lg:text-[15px] xl:text-base sm:whitespace-nowrap"
                      rightIcon={<ArrowRight className="w-5 h-5" />}
                    >
                      Falar com um especialista
                    </Button>

                    <Button
                      href="/certificado-digital/"
                      variant="secondary"
                      size="lg"
                      className="rounded-xl bg-brand-petroleum/60 border-white/25 hover:border-brand-sky/50 hover:bg-brand-petroleum-card backdrop-blur-sm lg:px-5 xl:px-7 lg:text-[15px] xl:text-base sm:whitespace-nowrap"
                      leftIcon={<Lock className="w-4 h-4 text-brand-sky" />}
                    >
                      Emitir Certificado Digital
                    </Button>
                  </div>
                </HeroItem>

                {/* Microcopy de Confiança */}
                <HeroItem>
                  <div className="pt-2 flex flex-wrap items-center gap-y-2.5 gap-x-6 text-xs text-gray-300">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0" aria-hidden="true" />
                      <span>Atendimento técnico direto</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0" aria-hidden="true" />
                      <span>e-CNPJ e e-CPF com agilidade</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0" aria-hidden="true" />
                      <span>Suporte sem call center</span>
                    </div>
                  </div>
                </HeroItem>
              </HeroEntrance>

              {/* Coluna Visual Lateral (5 Colunas) - Card Glassmórfico com Escudo */}
              <div className="lg:col-span-5 relative">
                <HeroAuthorityCard />
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            2. SOBRE A NOTUM
        ========================================================= */}
        <section
          id="sobre"
          className="relative py-16 sm:py-24 lg:py-32 bg-[#111921] border-t border-b border-brand-slate/20 overflow-hidden"
        >
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Asset Visual: Card Glassmórfico com Lupa Luminosa */}
              <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
                <AboutSymbolCard />
              </div>

              {/* Conteúdo Textual */}
              <Reveal className="lg:col-span-7 space-y-6 order-1 lg:order-2" delay={0.05}>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-sky/90">
                  <Search className="w-4 h-4 text-brand-sky" aria-hidden="true" />
                  <span>História &amp; Propósito</span>
                </div>

                <h2 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-white">
                  Por que &quot;Notum&quot;
                </h2>

                <p className="text-base sm:text-xl text-brand-sky font-medium leading-relaxed">
                  Notum vem do latim e significa &quot;certificar&quot;. É a base de tudo o que fazemos: garantir confiabilidade, controle e autenticidade em cada certificado e atendimento que entregamos.
                </p>

                <p className="text-base text-gray-300 leading-relaxed">
                  Da emissão de certificados digitais ao controle de uso e atendimento delivery onde você estiver, a Notum existe para trazer segurança e praticidade ao dia a dia do seu negócio. Com 7 anos de atuação no ramo, escritório em Mesquita (RJ) e atendimento para todo o Brasil.
                </p>

                <StaggerGroup className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4" staggerDelay={0.08}>
                  <StaggerItem className="flex">
                    <div className="relative w-full overflow-hidden p-5 rounded-2xl bg-gradient-to-b from-white/[0.07] to-[#131e28]/90 border border-white/15 hover:border-brand-sky/45 shadow-lg hover:shadow-xl hover:shadow-black/30 backdrop-blur-md transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 motion-reduce:hover:translate-y-0">
                      <div
                        className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-brand-sky/35 to-transparent pointer-events-none"
                        aria-hidden="true"
                      />
                      <h3 className="font-bold text-white text-sm mb-1.5 flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-brand-sky flex-shrink-0" aria-hidden="true" />
                        <span>Sede Própria no RJ</span>
                      </h3>
                      <p className="text-sm lg:text-xs text-gray-300/85 leading-relaxed">
                        Localizada em Mesquita (RJ), com atendimento presencial, delivery e online para empresas de todo o Brasil.
                      </p>
                    </div>
                  </StaggerItem>

                  <StaggerItem className="flex">
                    <div className="relative w-full overflow-hidden p-5 rounded-2xl bg-gradient-to-b from-white/[0.07] to-[#131e28]/90 border border-white/15 hover:border-brand-sky/45 shadow-lg hover:shadow-xl hover:shadow-black/30 backdrop-blur-md transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 motion-reduce:hover:translate-y-0">
                      <div
                        className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-brand-sky/35 to-transparent pointer-events-none"
                        aria-hidden="true"
                      />
                      <h3 className="font-bold text-white text-sm mb-1.5 flex items-center gap-2">
                        <Award className="w-4 h-4 text-brand-sky flex-shrink-0" aria-hidden="true" />
                        <span>7 Anos de Atuação</span>
                      </h3>
                      <p className="text-sm lg:text-xs text-gray-300/85 leading-relaxed">
                        7+ anos de experiência com solidez, compromisso ético e atendimento sem rodeios.
                      </p>
                    </div>
                  </StaggerItem>
                </StaggerGroup>
              </Reveal>
            </div>
          </div>
        </section>

        {/* =========================================================
            3. SERVIÇOS
        ========================================================= */}
        <section id="servicos" className="py-16 sm:py-24 lg:py-32 bg-brand-petroleum relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-sky">
                <span>Pilares de Atuação</span>
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                O que a Notum faz por você
              </h2>
              <p className="text-base sm:text-lg text-gray-300">
                Três frentes, um único padrão de confiança.
              </p>
            </Reveal>

            {/* Grid Assimétrico de Serviços com Destaque no Carro-Chefe */}
            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch" staggerDelay={0.08}>
              {/* Pilar 1: Certificado Digital (Card Destacado com Glow e Badge) */}
              <StaggerItem className="md:col-span-2 lg:col-span-1 flex">
                <div className="relative w-full flex flex-col rounded-2xl bg-gradient-to-b from-[#1c2e39] to-brand-petroleum-card p-6 sm:p-8 lg:p-6 xl:p-8 border-2 border-brand-sky/60 shadow-xl shadow-brand-sky/10 justify-between transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/85 hover:shadow-2xl hover:shadow-brand-sky/20 motion-reduce:hover:translate-y-0">
                  {/* Badge Destaque */}
                  <div className="absolute -top-3.5 left-6 bg-brand-sky text-brand-petroleum px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase shadow-md">
                    Mais Procurado
                  </div>

                  <div className="space-y-6 pt-2">
                    <div className="w-14 h-14 rounded-xl bg-brand-sky/15 border border-brand-sky/40 flex items-center justify-center text-brand-sky">
                      <Lock className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                        Certificado Digital
                      </h3>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        Emissão de certificados digitais (e-CNPJ, e-CPF e outros) com atendimento direto e suporte em toda a documentação, sem deixar sua empresa travada por um certificado vencido.
                      </p>
                    </div>
                    <ul className="space-y-2.5 text-sm lg:text-xs text-gray-300 pt-2 border-t border-brand-slate/20">
                      <li className="flex items-start sm:items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0 mt-0.5 sm:mt-0" />
                        <span>Validação rápida presencial ou por videoconferência</span>
                      </li>
                      <li className="flex items-start sm:items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0 mt-0.5 sm:mt-0" />
                        <span>e-CNPJ A1, A3 e e-CPF para pessoa física</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-8">
                    <Button
                      href="/certificado-digital/"
                      variant="primary"
                      size="md"
                      className="w-full justify-center"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Emitir meu certificado
                    </Button>
                  </div>
                </div>
              </StaggerItem>

              {/* Pilar 2: Controle de Uso de Certificado */}
              <StaggerItem className="lg:col-span-1 flex">
                <div className="w-full flex flex-col rounded-2xl bg-brand-petroleum-card p-6 sm:p-8 lg:p-6 xl:p-8 border border-brand-slate/30 shadow-lg justify-between transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/45 hover:shadow-2xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="space-y-6">
                    <div className="w-14 h-14 rounded-xl bg-brand-navy border border-brand-slate/40 flex items-center justify-center text-brand-sky">
                      <KeyRound className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                        Controle de Uso de Certificado
                      </h3>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        Hoje você tem controle de quem utiliza seu certificado digital?
                      </p>
                    </div>
                    <ul className="space-y-2.5 text-sm lg:text-xs text-gray-300 pt-2 border-t border-brand-slate/20">
                      <li className="flex items-start sm:items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0 mt-0.5 sm:mt-0" />
                        <span>Saiba quem usa e quando seu certificado é utilizado</span>
                      </li>
                      <li className="flex items-start sm:items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0 mt-0.5 sm:mt-0" />
                        <span>Registro de uso e segurança sem perder o controle</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-8">
                    <Button
                      href={getWhatsAppLink("Olá! Gostaria de saber mais sobre o Controle de Uso de Certificado da Notum.")}
                      isExternal
                      variant="secondary"
                      size="md"
                      className="w-full justify-center"
                    >
                      Controlar meu certificado
                    </Button>
                  </div>
                </div>
              </StaggerItem>

              {/* Pilar 3: Atendimento Delivery */}
              <StaggerItem className="lg:col-span-1 flex">
                <div className="w-full flex flex-col rounded-2xl bg-brand-petroleum-card p-6 sm:p-8 lg:p-6 xl:p-8 border border-brand-slate/30 shadow-lg justify-between transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/45 hover:shadow-2xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="space-y-6">
                    <div className="w-14 h-14 rounded-xl bg-brand-navy border border-brand-slate/40 flex items-center justify-center text-brand-sky">
                      <Truck className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                        Atendimento Delivery
                      </h3>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        A Notum vai até você. Atendemos onde você estiver, sem precisar se deslocar até nossa loja ou escritório.
                      </p>
                    </div>
                    <ul className="space-y-2.5 text-sm lg:text-xs text-gray-300 pt-2 border-t border-brand-slate/20">
                      <li className="flex items-start sm:items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0 mt-0.5 sm:mt-0" />
                        <span>Atendimento no endereço da sua empresa ou residência</span>
                      </li>
                      <li className="flex items-start sm:items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0 mt-0.5 sm:mt-0" />
                        <span>Agilidade e comodidade sem interromper sua rotina</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-8">
                    <Button
                      href={getWhatsAppLink("Olá! Gostaria de agendar o Atendimento Delivery da Notum.")}
                      isExternal
                      variant="secondary"
                      size="md"
                      className="w-full justify-center"
                    >
                      Agendar delivery
                    </Button>
                  </div>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>

        {/* =========================================================
            4. DIFERENCIAIS (FAIXA COM GRADIENTE OFICIAL NOTUM)
        ========================================================= */}
        <section
          id="diferenciais"
          className="relative py-16 sm:py-24 bg-gradient-brand text-white overflow-hidden"
        >
          {/* Lupa em Traço Fino de Marca D'água ao Fundo */}
          <div
            className="absolute -right-16 -bottom-16 w-64 h-64 sm:w-96 sm:h-96 opacity-10 pointer-events-none select-none"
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
                Padrão Notum
              </span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                Por que empresas confiam na Notum
              </h2>
              <p className="text-base sm:text-lg text-gray-200">
                Construímos relacionamentos de longo prazo baseados em clareza, suporte imediato e responsabilidade técnica.
              </p>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6" staggerDelay={0.07}>
              {/* Diferencial 1 */}
              <StaggerItem className="flex">
                <div className="w-full bg-brand-navy/80 rounded-xl p-6 border border-brand-sky/20 backdrop-blur-sm space-y-3 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/50 hover:shadow-xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="text-brand-sky font-bold text-2xl">01</div>
                  <h4 className="font-bold text-lg text-white">Atendimento Direto</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Atendimento técnico direto, sem enrolação. Você fala com quem entende do assunto e resolve sua pendência.
                  </p>
                </div>
              </StaggerItem>

              {/* Diferencial 2 */}
              <StaggerItem className="flex">
                <div className="w-full bg-brand-navy/80 rounded-xl p-6 border border-brand-sky/20 backdrop-blur-sm space-y-3 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/50 hover:shadow-xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="text-brand-sky font-bold text-2xl">02</div>
                  <h4 className="font-bold text-lg text-white">Processos Claros</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Processos de certificação claros, sem letras miúdas. Você sabe exatamente o que precisa e quando fica pronto.
                  </p>
                </div>
              </StaggerItem>

              {/* Diferencial 3 */}
              <StaggerItem className="flex">
                <div className="w-full bg-brand-navy/80 rounded-xl p-6 border border-brand-sky/20 backdrop-blur-sm space-y-3 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/50 hover:shadow-xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="text-brand-sky font-bold text-2xl">03</div>
                  <h4 className="font-bold text-lg text-white">Parceiro Único</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Um único parceiro para emissão, controle de uso de certificado e atendimento delivery: menos burocracia e mais segurança.
                  </p>
                </div>
              </StaggerItem>

              {/* Diferencial 4 */}
              <StaggerItem className="flex">
                <div className="w-full bg-brand-navy/80 rounded-xl p-6 border border-brand-sky/20 backdrop-blur-sm space-y-3 transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand-sky/50 hover:shadow-xl hover:shadow-black/30 motion-reduce:hover:translate-y-0">
                  <div className="text-brand-sky font-bold text-2xl">04</div>
                  <h4 className="font-bold text-lg text-white">7 Anos de Atuação</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Experiência consolidada atuando há 7 anos no ramo com soluções tecnológicas corporativas e certificação digital.
                  </p>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>

        {/* =========================================================
            5. QUEM ESTÁ À FRENTE (VINICIUS CARPES)
        ========================================================= */}
        <FounderSection
          id="lideranca"
          imageLayout="right"
          eyebrow="Liderança & Atendimento"
          title="Quem está à frente da Notum Digital"
          lead="Sob a direção de Vinicius Carpes, a Notum une rigor técnico e atendimento próximo, da certificação digital ao controle de uso e atendimento delivery."
          paragraphs={[
            "Certificação digital exige confiança. Quando um certificado vence, você precisa controlar quem o utiliza ou quer atendimento delivery sem parar a rotina, ninguém quer perder horas repetindo o mesmo problema para atendentes diferentes.",
            "À frente da Notum Digital, Vinicius Carpes atua há 7 anos no ramo mantendo um padrão simples e raro no setor: atendimento direto, processos transparentes e compromisso real com prazos. Com escritório físico em Mesquita (RJ), atendimento delivery e online para todo o Brasil, você sabe exatamente com quem está falando e quem responde pelo resultado.",
          ]}
          quote="Tecnologia precisa trabalhar a favor do seu negócio. Nosso compromisso é entregar segurança, clareza e um atendimento em que você pode confiar de verdade."
          highlights={[
            {
              label: "Atendimento direto",
              description: "Contato objetivo com quem entende da parte técnica e resolve.",
            },
            {
              label: "Visão integrada",
              description: "Certificação digital, controle de uso e atendimento delivery no mesmo lugar.",
            },
            {
              label: "Todo o Brasil",
              description: "Atendimento online em todo o país e escritório físico em Mesquita (RJ).",
            },
          ]}
          ctaLabel="Falar com a equipe da Notum"
          whatsappMessage="Olá! Vim pelo site da Notum Digital e gostaria de atendimento com a equipe do Vinicius Carpes."
        />

        {/* =========================================================
            6. PROVA SOCIAL & AVALIAÇÕES GOOGLE 5 ESTRELAS
        ========================================================= */}
        <GoogleReviewsSection
          id="avaliacoes"
          title="O que nossos clientes dizem no Google"
          subtitle="Empresas, contabilidades e profissionais que contam com a nossa agilidade técnica e atendimento nota 10 diariamente."
          whatsappMessage="Olá! Vi as avaliações no Google e gostaria de falar com a equipe da Notum."
        />

        {/* =========================================================
            7. PERGUNTAS FREQUENTES
        ========================================================= */}
        <section id="faq" className="py-16 sm:py-24 lg:py-32 bg-brand-petroleum">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-10 sm:mb-16 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-sky">
                Tire suas dúvidas
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Perguntas frequentes
              </h2>
              <p className="text-base text-gray-300">
                Esclarecimentos sobre certificação digital, controle de uso e atendimento delivery.
              </p>
            </Reveal>

            <Accordion items={faqList} defaultOpenId={1} />
          </div>
        </section>

        {/* =========================================================
            8. CTA FINAL
        ========================================================= */}
        <section
          id="final-cta-section"
          className="relative py-16 sm:py-24 lg:py-32 bg-gradient-brand text-white overflow-hidden"
        >
          {/* Textura Geométrica e Lupa ao Fundo */}
          <NotumGeometricPattern opacity={0.15} />
          <div
            className="absolute -left-20 -bottom-20 w-64 h-64 sm:w-80 sm:h-80 opacity-10 pointer-events-none select-none"
            aria-hidden="true"
          >
            <Image
              src="/brand/logo/simbolo.png"
              alt=""
              fill
              className="object-contain"
            />
          </div>

          <Reveal className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 space-y-6 sm:space-y-8" y={18}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-navy/70 border border-brand-sky/40 text-brand-sky text-xs font-bold uppercase tracking-wider max-w-full">
              <MessageSquare className="w-4 h-4 flex-shrink-0" />
              <span>Atendimento Direto & Imediato</span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight">
              Pronto para ter mais confiança na sua tecnologia?
            </h2>

            <p className="text-base sm:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
              Fale agora com a Notum e resolva emissão, controle de uso ou atendimento delivery com um único parceiro.
            </p>

            <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <Button
                href={getWhatsAppLink("Olá! Vim pelo site institucional da Notum e gostaria de atendimento agora.")}
                isExternal
                variant="primary"
                size="xl"
                className="w-full sm:w-auto"
                leftIcon={<MessageSquare className="w-5 h-5 text-brand-petroleum" />}
              >
                Falar no WhatsApp
              </Button>
            </div>

            <p className="text-xs text-gray-300">
              Resposta rápida em horário comercial · Sem robôs de atendimento
            </p>
          </Reveal>
        </section>
      </main>

      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
