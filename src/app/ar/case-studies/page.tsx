import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/seo";
import CaseStudiesClient from "@/app/case-studies/CaseStudiesClient";

export const metadata: Metadata = {
  title: "دراسات الحالة وسابقة الأعمال | نوى الرقمية",
  description: "استكشف كيف ساعدنا الشركات الرائدة في السعودية والخليج على مضاعفة نموها التجاري وتصدر نتائج البحث عبر حلول تسويقية وبرمجية متقدمة.",
  alternates: {
    canonical: getCanonicalUrl("/ar/case-studies"),
    languages: {
      en: getCanonicalUrl("/case-studies"),
      ar: getCanonicalUrl("/ar/case-studies"),
      "x-default": getCanonicalUrl("/case-studies"),
    },
  },
};

export default function ArabicCaseStudiesPage() {
  return <CaseStudiesClient locale="ar" />;
}
