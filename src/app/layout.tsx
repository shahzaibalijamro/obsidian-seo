import type { Metadata } from "next";
import Script from "next/script";
import { headers } from "next/headers";
import { Montserrat, Inter, Cairo } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
});

import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Nawa Digital - Elevating Digital Landscapes",
  description: "Premium Digital Agency",
};

import GlobalLayoutWrapper from "./GlobalLayoutWrapper";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const locale = headersList.get("x-locale") || "en";
  const isArabic = locale === "ar";

  return (
    <html
      lang={isArabic ? "ar" : "en"}
      dir={isArabic ? "rtl" : "ltr"}
      className={`scroll-smooth ${montserrat.variable} ${inter.variable} ${cairo.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        <Script
          id="gtag-init"
          strategy="afterInteractive"
        >{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
        `}</Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MCQ4PCTW"
          strategy="afterInteractive"
        />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body-md antialiased selection:bg-inverse-primary selection:text-on-primary bg-mesh">
        <GlobalLayoutWrapper>
          {children}
        </GlobalLayoutWrapper>
      </body>
    </html>
  );
}
