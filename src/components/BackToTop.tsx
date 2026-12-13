"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function BackToTop() {
  const pathname = usePathname() || "";
  const isArabic = pathname.startsWith("/ar");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when page is scrolled down 400px
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 end-8 w-12 h-12 rounded-full glass-panel flex items-center justify-center text-primary hover:bg-primary/10 transition-all duration-300 z-50 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      }`}
      aria-label={isArabic ? "العودة إلى الأعلى" : "Back to top"}
    >
      <span className="material-symbols-outlined">arrow_upward</span>
    </button>
  );
}
