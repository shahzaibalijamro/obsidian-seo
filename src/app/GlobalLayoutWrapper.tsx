"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AmbientBackground from "@/components/AmbientBackground";
import ContactSection from "@/components/ContactSection";
import BackToTop from "@/components/BackToTop";

export default function GlobalLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const isArabic = pathname?.startsWith('/ar');

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = isArabic ? 'ar' : 'en';
      document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    }
  }, [isArabic]);

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <AmbientBackground />
      <Header />
      {children}
      <ContactSection />
      <Footer />
      <BackToTop />
    </>
  );
}
