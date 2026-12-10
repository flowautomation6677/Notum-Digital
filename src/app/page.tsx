import React from "react";
import Image from "next/image";
import {
  ShieldCheck,
  KeyRound,
  Truck,
  CheckCircle2,
  Lock,
  Search,
  ArrowRight,
  MessageSquare,
  Building2,
  Award,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Accordion, FAQItem } from "@/components/ui/accordion";
import { WhatsAppFloating } from "@/components/ui/whatsapp-floating";
import {
  CountUp,
  EditorialPhoto,
  HeroEntrance,
  HeroItem,
  ParallaxLayer,
  Reveal,
  SectionDividerReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/ui/motion";
import { NotumGeometricPattern, TechnicalGridOverlay } from "@/components/brand/geometric-pattern";
import { GoogleReviewsSection } from "@/components/brand/google-reviews-section";
import { InternationalAttendanceSection } from "@/components/brand/international-attendance-section";
import { DeliveryAttendanceSection } from "@/components/brand/delivery-attendance-section";
import { HeroAuthorityCard } from "@/components/brand/hero-authority-card";
import { AboutSymbolCard } from "@/components/brand/about-symbol-card";
import { ControlGovernanceVisual, NotumLensEmblem } from "@/components/brand/brand-visual-panels";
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
    <div id="top" className="relative min-h-screen bg-brand-petroleum text-white flex flex-col overflow-x-clip">
      <Navbar />

      <main className="flex-grow">
        {/* =========================================================
            1. HERO SECTION
        ========================================================= */}
        <section
          id="hero-section"
          className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden surface-notum-hero"
        >
          {/* Fotografia arquitetônica atmosférica com parallax sutil */}
          <ParallaxLayer
            offset={30}
            className="absolute -inset-y-12 inset-x-0 pointer-events-none select-none"
          >
            <Image
              src="/images/arquitetura-solidez.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-[0.13] mix-blend-luminosity"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#111A22]/85 via-[#131E26]/75 to-[#10181D]"
              aria-hidden="true"
            />
          </ParallaxLayer>

          {/* Texturas sutis mascaradas */}
          <NotumGeometricPattern opacity={0.05} />
          <TechnicalGridOverlay className="opacity-30" />

          {/* Assinatura arquitetônica discreta da lupa N ao fundo com contraparallax */}
          <ParallaxLayer
            offset={-26}
            className="absolute -right-24 top-1/2 -translate-y-1/2 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] opacity-[0.045] pointer-events-none select-none"
          >
            <Image
              src="/brand/logo/simbolo.png"
              alt=""
              fill
              className="object-contain"
            />
          </ParallaxLayer>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
              {/* Coluna Texto (7 Colunas no Desktop) */}
              <HeroEntrance className="lg:col-span-7 space-y-7 text-left">
                {/* Rótulo de Autoridade */}
                <HeroItem>
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-[#111A22]/85 border border-brand-sky/25 text-brand-sky font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] leading-snug backdrop-blur-sm">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-sky flex-shrink-0" aria-hidden="true" />
                    <span>7 anos de atuação · Mesquita (RJ) e todo o Brasil</span>
                  </div>
                </HeroItem>

                {/* H1 Principal */}
                <HeroItem>
                  <h1 className="font-display text-[2.2rem] sm:text-5xl lg:text-[3.5rem] xl:text-[3.95rem] font-semibold tracking-[-0.025em] text-white leading-[1.08] sm:leading-[1.05]">
                    Certificação, tecnologia e{" "}
                    <span className="italic font-normal text-brand-sky">confiança</span>{" "}
                    para o seu negócio
                  </h1>
                </HeroItem>

                {/* Subtítulo Parágrafo */}
                <HeroItem>
                  <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                    A Notum Tecnologia une certificação digital, controle de uso de certificado e atendimento delivery em um único parceiro confiável para empresas que não podem errar.
                  </p>
                </HeroItem>

                {/* Ações de Conversão */}
                <HeroItem>
                  <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                    <Button
                      href={getWhatsAppLink("Olá! Gostaria de falar com um especialista da Notum Tecnologia.")}
                      isExternal
                      variant="primary"
                      size="lg"
                      className="lg:px-6 xl:px-7 lg:text-[15px] xl:text-base sm:whitespace-nowrap"
                      rightIcon={<ArrowRight className="w-5 h-5" />}
                    >
                      Falar com um especialista
                    </Button>

                    <Button
                      href="/certificado-digital/"
                      variant="secondary"
                      size="lg"
                      className="lg:px-6 xl:px-7 lg:text-[15px] xl:text-base sm:whitespace-nowrap"
                      leftIcon={<Lock className="w-4 h-4 text-brand-sky" />}
                    >
                      Emitir Certificado Digital
                    </Button>
                  </div>
                </HeroItem>

                {/* Microcopy de Confiança */}
                <HeroItem>
                  <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-y-2.5 gap-x-6 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-sky flex-shrink-0" aria-hidden="true" />
                      <span>Atendimento técnico direto</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-sky flex-shrink-0" aria-hidden="true" />
                      <span>e-CNPJ e e-CPF com agilidade</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-sky flex-shrink-0" aria-hidden="true" />
                      <span>Suporte sem call center</span>
                    </div>
                  </div>
                </HeroItem>
              </HeroEntrance>

              {/* Coluna Visual Lateral (5 Colunas) */}
              <div className="lg:col-span-5 relative">
                <HeroAuthorityCard />
              </div>
            </div>
          </div>

          {/* Linha fina inferior animada */}
          <div className="absolute inset-x-0 bottom-0">
            <SectionDividerReveal />
          </div>
        </section>

        {/* =========================================================
            2. SOBRE A NOTUM
        ========================================================= */}
        <section
          id="sobre"
          className="relative py-20 sm:py-28 lg:py-36 bg-[#10181D] border-b border-white/[0.08] overflow-hidden"
        >
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Asset Visual: Díptico Arquitetônico + Símbolo Oficial com Retícula Óptica */}
              <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
                <AboutSymbolCard />
              </div>

              {/* Conteúdo Textual em Cascata */}
              <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
                <StaggerGroup className="space-y-6" staggerDelay={0.09} delayChildren={0.04}>
                  <StaggerItem>
                    <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-brand-sky">
                      <span>01</span>
                      <span className="w-8 h-px bg-brand-sky/45" aria-hidden="true" />
                      <Search className="w-3.5 h-3.5 text-brand-sky shrink-0" aria-hidden="true" />
                      <span>História &amp; Propósito</span>
                    </div>
                  </StaggerItem>

                  <StaggerItem>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold tracking-[-0.02em] text-white leading-[1.1]">
                      Por que &quot;Notum&quot;
                    </h2>
                  </StaggerItem>

                  <StaggerItem>
                    <p className="font-display text-lg sm:text-[1.35rem] text-brand-sky/95 font-normal leading-relaxed">
                      Notum vem do latim e significa &quot;certificar&quot;. É a base de tudo o que fazemos: garantir confiabilidade, controle e autenticidade em cada certificado e atendimento que entregamos.
                    </p>
                  </StaggerItem>

                  <StaggerItem>
                    <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                      Da emissão de certificados digitais ao controle de uso e atendimento delivery onde você estiver, a Notum existe para trazer segurança e praticidade ao dia a dia do seu negócio. Com 7 anos de atuação no ramo, escritório em Mesquita (RJ) e atendimento para todo o Brasil.
                    </p>
                  </StaggerItem>
                </StaggerGroup>

                {/* Dois Destaques em Divisão Editorial Limpa */}
                <StaggerGroup
                  className="pt-6 mt-2 border-t border-white/[0.1] grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-0 sm:divide-x sm:divide-white/[0.1]"
                  staggerDelay={0.1}
                  delayChildren={0.12}
                >
                  <StaggerItem className="sm:pr-7 space-y-2">
                    <h3 className="font-semibold text-white text-sm flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-md bg-white/[0.04] border border-white/[0.1] inline-flex items-center justify-center text-brand-sky shrink-0">
                        <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>Sede Própria no RJ</span>
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Localizada em Mesquita (RJ), com atendimento presencial, delivery e online para empresas de todo o Brasil.
                    </p>
                  </StaggerItem>

                  <StaggerItem className="sm:pl-7 space-y-2">
                    <h3 className="font-semibold text-white text-sm flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-md bg-white/[0.04] border border-white/[0.1] inline-flex items-center justify-center text-brand-sky shrink-0">
                        <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>
                        <CountUp to={7} duration={1} /> Anos de Atuação
                      </span>
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      7+ anos de experiência com solidez, compromisso ético e atendimento sem rodeios.
                    </p>
                  </StaggerItem>
                </StaggerGroup>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            3. SERVIÇOS (LAYOUT ASSIMÉTRICO 6 + 6 COM FOTOGRAFIA E ARTES DA MARCA)
        ========================================================= */}
        <section id="servicos" className="py-20 sm:py-28 lg:py-36 bg-brand-petroleum relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-16">
              <StaggerGroup className="lg:col-span-7 space-y-4" staggerDelay={0.09}>
                <StaggerItem>
                  <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-brand-sky">
                    <span>02</span>
                    <span className="w-8 h-px bg-brand-sky/45" aria-hidden="true" />
                    <span>Pilares de Atuação</span>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-semibold tracking-[-0.02em] text-white leading-[1.08]">
                    O que a Notum faz por você
                  </h2>
                </StaggerItem>
              </StaggerGroup>

              <Reveal delay={0.12} className="lg:col-span-5 lg:text-right">
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  Três frentes, um único padrão de confiança.
                </p>
              </Reveal>
            </div>

            {/* Grid Assimétrico Editorial: Pilar Principal (6 cols) + 2 Pilares Complementares (6 cols) */}
            <StaggerGroup className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" staggerDelay={0.1}>
              {/* Pilar 1: Certificado Digital (Carro-Chefe em Destaque com Fotografia Editorial) */}
              <StaggerItem className="lg:col-span-6 flex">
                <div className="notum-card-lift relative w-full flex flex-col justify-between overflow-hidden rounded-xl bg-[#141C2B] p-6 sm:p-8 border border-brand-sky/40 hover:border-brand-sky/75 shadow-[0_28px_64px_-24px_rgba(0,0,0,0.8)]">
                  {/* Barra superior sky */}
                  <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-brand-sky via-brand-sky/60 to-transparent pointer-events-none" aria-hidden="true" />

                  {/* Marca d'água sutil da lupa N */}
                  <div
                    className="absolute -right-12 -bottom-12 w-52 h-52 opacity-[0.05] pointer-events-none select-none"
                    aria-hidden="true"
                  >
                    <Image src="/brand/logo/simbolo.png" alt="" fill className="object-contain" />
                  </div>

                  <div className="relative space-y-6">
                    {/* Fotografia Editorial de Certificação Corporativa */}
                    <EditorialPhoto
                      src="/images/certificado-corporativo.jpg"
                      alt="Mesa corporativa com notebooks e documentos em análise representando emissão de certificado digital"
                      aspectClassName="aspect-[16/9]"
                      sizes="(max-width: 1024px) 100vw, 560px"
                      parallaxOffset={16}
                      showBrandMark
                      delay={0.08}
                    />

                    <div className="flex items-center justify-between gap-3">
                      <div className="w-12 h-12 rounded-lg bg-brand-sky/12 border border-brand-sky/35 flex items-center justify-center text-brand-sky">
                        <Lock className="w-5 h-5" />
                      </div>
                      <span className="bg-brand-sky text-[#0C161B] px-3 py-1 rounded-md font-mono-tech text-[11px] font-semibold tracking-[0.14em] uppercase">
                        Mais Procurado
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white">
                        Certificado Digital
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
                        Emissão de certificados digitais (e-CNPJ, e-CPF e outros) com atendimento direto e suporte em toda a documentação, sem deixar sua empresa travada por um certificado vencido.
                      </p>
                    </div>

                    <ul className="space-y-3 text-sm text-slate-200 pt-5 border-t border-white/[0.1]">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0 mt-0.5" />
                        <span>Validação rápida presencial ou por videoconferência</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0 mt-0.5" />
                        <span>e-CNPJ A1, A3 e e-CPF para pessoa física</span>
                      </li>
                    </ul>
                  </div>

                  <div className="relative pt-8">
                    <Button
                      href="/certificado-digital/"
                      variant="primary"
                      size="lg"
                      className="w-full justify-center"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Emitir meu certificado
                    </Button>
                  </div>
                </div>
              </StaggerItem>

              {/* Coluna Direita: Pilares 2 e 3 Empilhados com Composição Visual Própria */}
              <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
                {/* Pilar 2: Controle de Uso de Certificado */}
                <StaggerItem className="flex">
                  <div className="notum-card-lift w-full flex flex-col justify-between rounded-xl bg-[#142027] p-6 sm:p-7 border border-white/[0.09] hover:border-brand-sky/45 hover:bg-[#17252D] space-y-5">
                    <div className="space-y-4">
                      {/* Painel gráfico da marca com fotografia de segurança digital */}
                      <ControlGovernanceVisual />

                      <div className="flex items-center justify-between gap-3 pt-1">
                        <div className="w-10 h-10 rounded-lg bg-[#15172E] border border-white/[0.1] flex items-center justify-center text-brand-sky">
                          <KeyRound className="w-5 h-5" />
                        </div>
                        <span className="font-mono-tech text-xs tracking-[0.16em] text-slate-500">
                          02
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.015em] text-white mb-2">
                          Controle de Uso de Certificado
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          Hoje você tem controle de quem utiliza seu certificado digital?
                        </p>
                      </div>

                      <ul className="space-y-2 text-sm text-slate-300 pt-3 border-t border-white/[0.08]">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0 mt-0.5" />
                          <span>Saiba quem usa e quando seu certificado é utilizado</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0 mt-0.5" />
                          <span>Registro de uso e segurança sem perder o controle</span>
                        </li>
                      </ul>
                    </div>

                    <div className="pt-2">
                      <Button
                        href={getWhatsAppLink("Olá! Gostaria de saber mais sobre o Controle de Uso de Certificado da Notum.")}
                        isExternal
                        variant="secondary"
                        size="md"
                        className="w-full sm:w-auto justify-center"
                      >
                        Controlar meu certificado
                      </Button>
                    </div>
                  </div>
                </StaggerItem>

                {/* Pilar 3: Atendimento Delivery */}
                <StaggerItem className="flex">
                  <div className="notum-card-lift w-full flex flex-col justify-between rounded-xl bg-[#111B21] p-6 sm:p-7 border border-white/[0.09] border-l-2 border-l-brand-sky/45 hover:border-brand-sky/55 hover:bg-[#15222A] space-y-5">
                    <div className="space-y-4">
                      {/* Faixa fotográfica editorial do atendimento delivery */}
                      <EditorialPhoto
                        src="/images/atendimento-delivery.jpg"
                        alt="Reunião presencial em mesa de escritório representando o atendimento delivery até o endereço do cliente"
                        aspectClassName="aspect-[21/8]"
                        sizes="(max-width: 1024px) 100vw, 540px"
                        parallaxOffset={12}
                        showCorners={false}
                        delay={0.1}
                      />

                      <div className="flex items-center justify-between gap-3 pt-1">
                        <div className="w-10 h-10 rounded-lg bg-[#15172E] border border-white/[0.1] flex items-center justify-center text-brand-sky">
                          <Truck className="w-5 h-5" />
                        </div>
                        <span className="font-mono-tech text-xs tracking-[0.16em] text-slate-500">
                          03
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.015em] text-white mb-2">
                          Atendimento Delivery
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          A Notum vai até você. Atendemos onde você estiver, sem precisar se deslocar até nossa loja ou escritório.
                        </p>
                      </div>

                      <ul className="space-y-2 text-sm text-slate-300 pt-3 border-t border-white/[0.08]">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0 mt-0.5" />
                          <span>Atendimento no endereço da sua empresa ou residência</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-brand-sky flex-shrink-0 mt-0.5" />
                          <span>Agilidade e comodidade sem interromper sua rotina</span>
                        </li>
                      </ul>
                    </div>

                    <div className="pt-2">
                      <Button
                        href={getWhatsAppLink("Olá! Gostaria de agendar o Atendimento Delivery da Notum.")}
                        isExternal
                        variant="secondary"
                        size="md"
                        className="w-full sm:w-auto justify-center"
                      >
                        Agendar delivery
                      </Button>
                    </div>
                  </div>
                </StaggerItem>
              </div>
            </StaggerGroup>
          </div>
        </section>

        {/* =========================================================
            4. ATENDIMENTO DELIVERY
        ========================================================= */}
        <DeliveryAttendanceSection
          id="atendimento-delivery"
          whatsappMessage="Olá! Vim pelo site da Notum e gostaria de agendar o Atendimento Delivery."
        />

        {/* =========================================================
            5. DIFERENCIAIS (GRADE ARQUITETÔNICA + COMPOSIÇÃO VISUAL DE SOLIDEZ)
        ========================================================= */}
        <section
          id="diferenciais"
          className="relative py-20 sm:py-28 lg:py-36 surface-notum-band border-b border-white/[0.08] text-white overflow-hidden"
        >
          {/* Lupa em Traço Fino de Marca D'água ao Fundo com Parallax */}
          <ParallaxLayer
            offset={-28}
            className="absolute -right-14 -bottom-16 w-72 h-72 sm:w-[440px] sm:h-[440px] opacity-[0.055] pointer-events-none select-none"
          >
            <Image
              src="/brand/logo/simbolo.png"
              alt=""
              fill
              className="object-contain"
            />
          </ParallaxLayer>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12 sm:mb-16">
              <StaggerGroup className="lg:col-span-7 space-y-4" staggerDelay={0.09}>
                <StaggerItem>
                  <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-brand-sky">
                    <span>04</span>
                    <span className="w-8 h-px bg-brand-sky/45" aria-hidden="true" />
                    <span>Padrão Notum</span>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-semibold tracking-[-0.02em] text-white leading-[1.08]">
                    Por que empresas confiam na Notum
                  </h2>
                </StaggerItem>
                <StaggerItem>
                  <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                    Construímos relacionamentos de longo prazo baseados em clareza, suporte imediato e responsabilidade técnica.
                  </p>
                </StaggerItem>
              </StaggerGroup>

              {/* Composição Editorial: Fotografia Corporativa + Emblema Óptico N */}
              <div className="lg:col-span-5 relative">
                <EditorialPhoto
                  src="/images/parceria-confianca.jpg"
                  alt="Aperto de mãos corporativo simbolizando compromisso e relacionamento de confiança"
                  aspectClassName="aspect-[16/10]"
                  sizes="(max-width: 1024px) 100vw, 480px"
                  parallaxOffset={20}
                  direction="left"
                  overlayTone="navy"
                  delay={0.1}
                >
                  <div className="absolute right-4 bottom-4 z-10 hidden sm:block">
                    <NotumLensEmblem className="scale-[0.62] origin-bottom-right" />
                  </div>
                </EditorialPhoto>
              </div>
            </div>

            <SectionDividerReveal className="mb-2" />

            <StaggerGroup
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-white/[0.12] divide-y md:divide-y-0 md:divide-x divide-white/[0.1]"
              staggerDelay={0.09}
            >
              {/* Diferencial 1 */}
              <StaggerItem className="flex">
                <div className="group relative w-full py-8 md:px-6 lg:px-7 first:md:pl-0 last:lg:pr-0 space-y-3.5 transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:hover:translate-y-0">
                  <span className="block w-8 h-px bg-brand-sky/50 group-hover:w-14 group-hover:bg-brand-sky transition-all duration-300 motion-reduce:transition-none" aria-hidden="true" />
                  <div className="font-display text-3xl sm:text-4xl font-medium tabular-nums text-brand-sky leading-none">
                    01
                  </div>
                  <h4 className="font-display font-medium text-xl text-white">
                    Atendimento Direto
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Atendimento técnico direto, sem enrolação. Você fala com quem entende do assunto e resolve sua pendência.
                  </p>
                </div>
              </StaggerItem>

              {/* Diferencial 2 */}
              <StaggerItem className="flex">
                <div className="group relative w-full py-8 md:px-6 lg:px-7 space-y-3.5 transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:hover:translate-y-0">
                  <span className="block w-8 h-px bg-white/20 group-hover:w-14 group-hover:bg-brand-sky transition-all duration-300 motion-reduce:transition-none" aria-hidden="true" />
                  <div className="font-display text-3xl sm:text-4xl font-medium tabular-nums text-brand-sky leading-none">
                    02
                  </div>
                  <h4 className="font-display font-medium text-xl text-white">
                    Processos Claros
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Processos de certificação claros, sem letras miúdas. Você sabe exatamente o que precisa e quando fica pronto.
                  </p>
                </div>
              </StaggerItem>

              {/* Diferencial 3 */}
              <StaggerItem className="flex">
                <div className="group relative w-full py-8 md:px-6 lg:px-7 md:border-t lg:border-t-0 md:border-white/[0.1] space-y-3.5 transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:hover:translate-y-0">
                  <span className="block w-8 h-px bg-white/20 group-hover:w-14 group-hover:bg-brand-sky transition-all duration-300 motion-reduce:transition-none" aria-hidden="true" />
                  <div className="font-display text-3xl sm:text-4xl font-medium tabular-nums text-brand-sky leading-none">
                    03
                  </div>
                  <h4 className="font-display font-medium text-xl text-white">
                    Parceiro Único
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Um único parceiro para emissão, controle de uso de certificado e atendimento delivery: menos burocracia e mais segurança.
                  </p>
                </div>
              </StaggerItem>

              {/* Diferencial 4 */}
              <StaggerItem className="flex">
                <div className="group relative w-full py-8 md:px-6 lg:px-7 lg:pr-0 md:border-t lg:border-t-0 md:border-white/[0.1] space-y-3.5 transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:hover:translate-y-0">
                  <span className="block w-8 h-px bg-white/20 group-hover:w-14 group-hover:bg-brand-sky transition-all duration-300 motion-reduce:transition-none" aria-hidden="true" />
                  <div className="font-display text-3xl sm:text-4xl font-medium tabular-nums text-brand-sky leading-none">
                    04
                  </div>
                  <h4 className="font-display font-medium text-xl text-white">
                    <CountUp to={7} duration={1} /> Anos de Atuação
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Experiência consolidada atuando há 7 anos no ramo com soluções tecnológicas corporativas e certificação digital.
                  </p>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>

        {/* =========================================================
            6. ATENDIMENTO NO EXTERIOR
        ========================================================= */}
        <InternationalAttendanceSection
          id="atendimento-exterior"
          whatsappMessage="Olá! Vim pelo site da Notum e gostaria de falar sobre o atendimento presencial no exterior."
        />

        {/* =========================================================
            7. PROVA SOCIAL & AVALIAÇÕES GOOGLE 5 ESTRELAS
        ========================================================= */}
        <GoogleReviewsSection
          id="avaliacoes"
          title="O que nossos clientes dizem no Google"
          subtitle="Empresas, contabilidades e profissionais que contam com a nossa agilidade técnica e atendimento nota 10 diariamente."
          whatsappMessage="Olá! Vi as avaliações no Google e gostaria de falar com a equipe da Notum."
        />

        {/* =========================================================
            8. PERGUNTAS FREQUENTES (COMPOSIÇÃO EDITORIAL 4/8 COM ÂNCORA VISUAL)
        ========================================================= */}
        <section id="faq" className="py-20 sm:py-28 lg:py-36 bg-brand-petroleum">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                <StaggerGroup className="space-y-4" staggerDelay={0.09}>
                  <StaggerItem>
                    <div className="flex items-center gap-3 font-mono-tech text-[11px] font-medium uppercase tracking-[0.22em] text-brand-sky">
                      <span>07</span>
                      <span className="w-8 h-px bg-brand-sky/45" aria-hidden="true" />
                      <span>Tire suas dúvidas</span>
                    </div>
                  </StaggerItem>
                  <StaggerItem>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white leading-[1.1]">
                      Perguntas frequentes
                    </h2>
                  </StaggerItem>
                  <StaggerItem>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      Esclarecimentos sobre certificação digital, controle de uso e atendimento delivery.
                    </p>
                  </StaggerItem>
                </StaggerGroup>

                {/* Âncora Visual Editorial na Coluna Sticky */}
                <EditorialPhoto
                  src="/images/videoconferencia-suporte.jpg"
                  alt="Mãos em notebook durante orientação técnica online sobre documentação e certificação digital"
                  aspectClassName="aspect-[16/10]"
                  sizes="(max-width: 1024px) 100vw, 380px"
                  parallaxOffset={14}
                  showBrandMark
                  delay={0.12}
                />
              </div>

              <div className="lg:col-span-8">
                <Accordion items={faqList} defaultOpenId={1} />
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            9. CTA FINAL
        ========================================================= */}
        <section
          id="final-cta-section"
          className="relative py-20 sm:py-28 lg:py-32 surface-notum-cta border-t border-white/[0.08] text-white overflow-hidden"
        >
          {/* Fotografia atmosférica sutil de fundo com parallax */}
          <ParallaxLayer
            offset={24}
            className="absolute -inset-y-12 inset-x-0 pointer-events-none select-none"
          >
            <Image
              src="/images/seguranca-digital.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-[0.12]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#13192C]/88 via-[#121D25]/82 to-[#0A1116]/95"
              aria-hidden="true"
            />
          </ParallaxLayer>

          <NotumGeometricPattern opacity={0.05} />

          <ParallaxLayer
            offset={-22}
            className="absolute -left-20 -bottom-20 w-72 h-72 sm:w-96 sm:h-96 opacity-[0.06] pointer-events-none select-none"
          >
            <Image
              src="/brand/logo/simbolo.png"
              alt=""
              fill
              className="object-contain"
            />
          </ParallaxLayer>

          <Reveal className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10" y={24}>
            <div className="relative rounded-2xl border border-white/[0.11] bg-[#0E161C]/72 backdrop-blur-md px-6 py-12 sm:px-12 sm:py-16 text-center shadow-[0_32px_70px_-24px_rgba(0,0,0,0.85)]">
              {/* Cantoneiras sutis */}
              <span className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t border-l border-brand-sky/50 pointer-events-none" aria-hidden="true" />
              <span className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t border-r border-brand-sky/50 pointer-events-none" aria-hidden="true" />
              <span className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b border-l border-white/15 pointer-events-none" aria-hidden="true" />
              <span className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b border-r border-white/15 pointer-events-none" aria-hidden="true" />

              <StaggerGroup className="space-y-6 sm:space-y-7" staggerDelay={0.08}>
                <StaggerItem>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-brand-sky/[0.08] border border-brand-sky/30 text-brand-sky font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] max-w-full">
                    <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>Atendimento Direto &amp; Imediato</span>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-semibold tracking-[-0.02em] text-white max-w-3xl mx-auto leading-[1.1]">
                    Pronto para ter mais confiança na sua tecnologia?
                  </h2>
                </StaggerItem>

                <StaggerItem>
                  <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
                    Fale agora com a Notum e resolva emissão, controle de uso ou atendimento delivery com um único parceiro.
                  </p>
                </StaggerItem>

                <StaggerItem>
                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
                    <Button
                      href={getWhatsAppLink("Olá! Vim pelo site institucional da Notum e gostaria de atendimento agora.")}
                      isExternal
                      variant="primary"
                      size="xl"
                      className="w-full sm:w-auto"
                      leftIcon={<MessageSquare className="w-5 h-5 text-[#0C161B]" />}
                    >
                      Falar no WhatsApp
                    </Button>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <p className="font-mono-tech text-[11px] tracking-[0.06em] text-slate-400">
                    Resposta rápida em horário comercial · Sem robôs de atendimento
                  </p>
                </StaggerItem>
              </StaggerGroup>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
      <WhatsAppFloating />
    </div>
  );
}
