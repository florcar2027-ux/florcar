import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import MobileBottomBar from "./mobile-bottom-bar";
import WhatsAppFloat from "./whatsapp-float";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Florcar | Transporte de carga y fletes",
    template: "%s | Florcar",
  },
  description:
    "Florcar ofrece soluciones de transporte de carga y fletes para particulares y empresas. Solicita una cotización y coordinemos tu próximo traslado.",
  keywords: [
    "transporte de carga",
    "fletes",
    "cotización de transporte",
    "Florcar",
  ],
  openGraph: {
    title: "Florcar | Transporte de carga y fletes",
    description:
      "Soluciones de transporte de carga y fletes para particulares y empresas.",
    type: "website",
    locale: "es_CL",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={geistSans.variable} suppressHydrationWarning>
      <body>
        <Script
          id="florcar-theme-init"
          src="/florcar-theme-init.js"
          strategy="beforeInteractive"
        />
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileBottomBar />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
