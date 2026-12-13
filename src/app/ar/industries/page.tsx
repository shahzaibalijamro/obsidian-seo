import type { Metadata } from "next";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import { arIndustryPages } from "@/data/ar/industries";
import { getCanonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
    title: "القطاعات والأسواق التي نخدمها | نوى الرقمية",
    description: "استكشف خدمات التسويق الرقمي، المحتوى، الأتمتة، والبرمجة لمختلف القطاعات والأسواق المتخصصة في السعودية.",
    alternates: {
        canonical: getCanonicalUrl("/ar/industries"),
        languages: {
            en: getCanonicalUrl("/industries"),
            ar: getCanonicalUrl("/ar/industries"),
            "x-default": getCanonicalUrl("/industries"),
        },
    },
};

export default function ArabicIndustriesPage() {
    return (
        <main>
            <HeroSection
                badgeText="القطاعات التي نخدمها"
                title={<>حلول رقمية مصممة خصيصاً <span className="text-gradient-indigo">لقطاعك التجاري</span></>}
                description="يختلف جمهور كل قطاع في سلوك البحث واتخاذ القرار. استكشف كيف نتعامل مع صناعة الطلب والمحتوى وتجارب الويب عبر مختلف القطاعات في السوق السعودي."
                buttons={[]}
            />
            <section className="py-section-padding-mobile sm:py-section-padding">
                <div className="mx-auto max-w-container-max px-margin-mobile sm:px-margin-desktop">
                    <h2 className="mb-10 font-display-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">استكشف حسب القطاع</h2>
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {arIndustryPages.map((industry) => (
                            <Link
                                key={industry.slug}
                                href={`/ar/industries/${industry.slug}`}
                                className="group glass-panel flex flex-col rounded-3xl p-7 transition-all duration-300 hover:border-primary/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-primary"
                            >
                                <h3 className="mb-3 font-headline-md text-2xl text-on-surface group-hover:text-primary transition-colors">
                                    {industry.name}
                                </h3>
                                <p className="mb-6 flex-1 font-body-md text-on-surface-variant leading-relaxed">
                                    {industry.description}
                                </p>
                                <span className="inline-flex items-center gap-2 font-label-md text-sm text-primary">
                                    <span>تفاصيل خدمات {industry.name}</span>
                                    <span aria-hidden="true" className="material-symbols-outlined text-lg rtl:rotate-180 transition-transform group-hover:translate-x-1">arrow_forward</span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
