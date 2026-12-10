import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { MotionProvider } from "@/components/providers/motion-provider";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#18242A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://notumtecnologia.com.br"),
  title: {
    default: "Notum Tecnologia | Certificação Digital, Controle de Uso e Delivery",
    template: "%s | Notum Tecnologia",
  },
  description:
    "A Notum Tecnologia une certificação digital, controle de uso de certificado e atendimento delivery, com escritório em Mesquita (RJ) e atuação em todo o Brasil.",
  keywords: [
    "Certificado Digital",
    "Certificado Digital Online",
    "e-CNPJ",
    "e-CPF",
    "Controle de Uso de Certificado",
    "Atendimento Delivery",
    "Mesquita RJ",
    "Notum Tecnologia",
    "Emissão Certificado Digital",
  ],
  authors: [{ name: "Notum Tecnologia e Soluções Ltda" }],
  creator: "Notum Tecnologia",
  icons: {
    icon: "/brand/logo/simbolo.png",
    apple: "/brand/logo/simbolo.png",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://notumtecnologia.com.br",
    siteName: "Notum Tecnologia",
    title: "Notum Tecnologia | Certificação, Tecnologia e Confiança",
    description:
      "Certificação digital e-CNPJ e e-CPF, controle de uso de certificado e atendimento delivery, com agilidade e atendimento direto para todo o Brasil.",
    images: [
      {
        url: "/brand/logo/logo-principal.png",
        width: 1200,
        height: 630,
        alt: "Notum Tecnologia - Certificação Digital, Controle de Uso e Atendimento Delivery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Notum Tecnologia | Certificação Digital, Controle de Uso e Delivery",
    description:
      "A Notum une certificação digital, controle de uso de certificado e atendimento delivery, com escritório em Mesquita (RJ) e atuação em todo o Brasil.",
    images: ["/brand/logo/logo-principal.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema JSON-LD para autoridade institucional e SEO Local
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Notum Tecnologia e Soluções Ltda",
    alternateName: "Notum Tecnologia",
    description:
      "Emissão de certificados digitais e-CNPJ e e-CPF, controle de uso de certificado e atendimento delivery.",
    taxID: "02.765.891/0001-00",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Coelho da Rocha, nº 1030",
      addressLocality: "Mesquita",
      addressRegion: "RJ",
      postalCode: "26574-391",
      addressCountry: "BR",
    },
    areaServed: [
      {
        "@type": "Country",
        name: "Brasil",
      },
      {
        "@type": "AdministrativeArea",
        name: "Rio de Janeiro",
      },
    ],
    url: "https://notumtecnologia.com.br",
    logo: "https://notumtecnologia.com.br/brand/logo/logo-principal.png",
    image: "https://notumtecnologia.com.br/brand/logo/logo-principal.png",
    priceRange: "$$",
  };

  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-brand-petroleum text-white font-sans antialiased selection:bg-brand-sky selection:text-brand-petroleum">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
