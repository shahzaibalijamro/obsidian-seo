import type { Metadata } from "next";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import { arLocationPages } from "@/data/ar/locations";
import { getCanonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
    title: "المدن والمناطق التي نخدمها في السعودية | نوى الرقمية",
    description: "استكشف خدمات نوى الرقمية للتسويق وتطوير الويب في مدن المملكة العربية السعودية: الرياض، جدة، الدمام، مكة، المدينة المنورة وغيرها.",
    alternates: {
        canonical: getCanonicalUrl("/ar/locations"),
        languages: {
            en: getCanonicalUrl("/locations"),
            ar: getCanonicalUrl("/ar/locations"),
            "x-default": getCanonicalUrl("/locations"),
        },
    },
};

export default function ArabicLocationsPage() {
    return (
        <main>
            <HeroSection
                badgeText="المدن والمناطق في المملكة"
                title={
                    <>
                        مناطق خدماتنا في <span className="text-gradient-indigo">كافة أنحاء السعودية</span>
                    </>
                }
                description="استكشف أدلتنا المخصصة لمدن المملكة وتعرف على كيفية مساعدة الشركات في كل مدينة لتعزيز حضورها ومضاعفة مبيعاتها."
                buttons={[]}
            />

            <section aria-labelledby="city-pages-heading" className="bg-surface-container-low py-section-padding-mobile sm:py-section-padding">
                <div className="mx-auto max-w-container-max px-margin-mobile sm:px-margin-desktop">
                    <div className="mb-10 max-w-2xl">
                        <p className="mb-4 font-label-md text-sm uppercase tracking-widest text-primary">استكشف حسب المدينة</p>
                        <h2 id="city-pages-heading" className="mb-4 font-display-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">مدن المملكة</h2>
                        <p className="text-base leading-7 text-on-surface-variant sm:text-body-lg">دليل متخصص لكل مدينة يوضح استراتيجيتنا لتسويق ونمو الشركات فيها.</p>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {arLocationPages.map((loc, index) => (
                            <Link
                                key={loc.slug}
                                href={`/ar/locations/${loc.slug}`}
                                className="group glass-panel rounded-2xl p-7 transition-all duration-300 hover:border-primary/40 hover:shadow-lg flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-xs font-mono font-bold text-primary px-2.5 py-1 rounded-full bg-primary/10">0{index + 1}</span>
                                        <span className="material-symbols-outlined text-primary text-2xl">location_on</span>
                                    </div>
                                    <h3 className="font-headline-md text-2xl text-on-surface mb-3 group-hover:text-primary transition-colors">
                                        {loc.name}
                                    </h3>
                                    <p className="text-body-md text-on-surface-variant line-clamp-3 mb-6">
                                        {loc.description}
                                    </p>
                                </div>
                                <div className="inline-flex items-center gap-2 font-label-md text-sm text-primary">
                                    <span>استكشف خدمات {loc.name}</span>
                                    <span className="material-symbols-outlined text-lg rtl:rotate-180 transition-transform group-hover:translate-x-1">arrow_forward</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
