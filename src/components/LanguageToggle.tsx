"use client";

import { usePathname, useRouter } from "next/navigation";

interface LanguageToggleProps {
  className?: string;
  mobile?: boolean;
}

export default function LanguageToggle({ className = "", mobile = false }: LanguageToggleProps) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const isArabic = pathname.startsWith("/ar");

  const toggleLanguage = () => {
    let nextPath: string;

    if (isArabic) {
      // Switching from Arabic to English: strip '/ar'
      nextPath = pathname.replace(/^\/ar(\/|$)/, "$1") || "/";
    } else {
      // Switching from English to Arabic: prefix '/ar'
      nextPath = pathname === "/" ? "/ar" : `/ar${pathname}`;
    }

    // Store preferred locale in cookie for 1 year
    const targetLocale = isArabic ? "en" : "ar";
    document.cookie = `NEXT_LOCALE=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;

    // Immediately update document direction & language on the client
    if (typeof document !== "undefined") {
      document.documentElement.lang = targetLocale;
      document.documentElement.dir = targetLocale === "ar" ? "rtl" : "ltr";
    }

    router.push(nextPath);
  };

  if (mobile) {
    return (
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
        className={`flex w-full items-center justify-between py-3 font-display-lg text-2xl text-on-surface transition-colors hover:text-primary ${className}`}
      >
        <span className="flex items-center gap-3">
          <span aria-hidden="true" className="material-symbols-outlined text-2xl text-primary">
            language
          </span>
          <span>{isArabic ? "Switch to English" : "التبديل إلى العربية"}</span>
        </span>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
          {isArabic ? "EN" : "العربية"}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
      title={isArabic ? "Switch to English" : "التبديل إلى العربية"}
      className={`group relative inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-xs font-semibold text-on-surface backdrop-blur-md transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary ${className}`}
    >
      <span
        aria-hidden="true"
        className="material-symbols-outlined text-base text-primary transition-transform group-hover:rotate-45"
      >
        language
      </span>
      <span className="tracking-wide">
        {isArabic ? "EN" : "العربية"}
      </span>
    </button>
  );
}
