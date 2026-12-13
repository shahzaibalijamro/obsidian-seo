import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/seo";
import ArabicContactClient from "./ArabicContactClient";

export const metadata: Metadata = {
  title: "تواصل معنا | نوى الرقمية",
  description: "تواصل مع فريق نوى الرقمية في السعودية. اطلب فحصاً لموقعك، أو ناقش مشروعك، أو احجز استشارة استراتيجية مع خبرائنا.",
  alternates: {
    canonical: getCanonicalUrl("/ar/contact"),
    languages: {
      en: getCanonicalUrl("/contact"),
      ar: getCanonicalUrl("/ar/contact"),
      "x-default": getCanonicalUrl("/contact"),
    },
  },
};

export default function ArabicContactPage() {
  return <ArabicContactClient />;
}
