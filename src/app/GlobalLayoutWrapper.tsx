"use client";

import { usePathname } from 'next/navigation';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AmbientBackground from "@/components/AmbientBackground";
import ContactSection from "@/components/ContactSection";
import BackToTop from "@/components/BackToTop";

export default function GlobalLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const normalizedPath = pathname?.replace(/\/+$/, "") || "/";
  const isAdmin = pathname?.startsWith('/admin');
  const isContactPage = normalizedPath === '/contact';

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <AmbientBackground />
      <Header />
      {children}
      {!isContactPage && <ContactSection />}
      <Footer />
      <BackToTop />
    </>
  );
}
