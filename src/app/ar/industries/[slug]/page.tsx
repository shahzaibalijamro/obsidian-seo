import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTASection from "@/components/CTASection";
import { arIndustryPages } from "@/data/ar/industries";
import { getCanonicalUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return arIndustryPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const industry = arIndustryPages.find((item) => item.slug === slug);
    if (!industry) notFound();
    return {
        title: `التسويق الرقمي وتطوير الويب لـ ${industry.name} | نوى الرقمية`,
        description: industry.description,
        alternates: {
            canonical: getCanonicalUrl(`/ar/industries/${slug}`),
            languages: {
                en: getCanonicalUrl(`/industries/${slug}`),
                ar: getCanonicalUrl(`/ar/industries/${slug}`),
                "x-default": getCanonicalUrl(`/industries/${slug}`),
            },
        },
    };
}

export default async function ArabicIndustryDetailPage({ params }: Props) {
    const { slug } = await params;
    const industry = arIndustryPages.find((item) => item.slug === slug);
    if (!industry) notFound();
    const related = arIndustryPages.filter((item) => item.slug !== slug).slice(0, 3);

    return (
        <main>
            <section className="relative overflow-hidden bg-mesh pb-24 pt-36 sm:pb-32 sm:pt-44">
                <div aria-hidden="true" className="pointer-events-none absolute -start-24 top-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[100px]" />
                <div className="relative mx-auto max-w-container-max px-margin-mobile sm:px-margin-desktop">
                    <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-on-surface-variant">
                        <Link href="/ar" className="hover:text-primary transition-colors">الرئيسية</Link>
                        <span aria-hidden="true" className="material-symbols-outlined text-base rtl:rotate-180">chevron_right</span>
                        <Link href="/ar/industries" className="hover:text-primary transition-colors">القطاعات</Link>
                        <span aria-hidden="true" className="material-symbols-outlined text-base rtl:rotate-180">chevron_right</span>
                        <span className="text-primary font-medium">{industry.name}</span>
                    </nav>
                    <p className="mb-6 inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 font-label-md text-sm uppercase tracking-widest text-primary">
                        {industry.name}
                    </p>
                    <h1 className="mb-7 max-w-4xl font-display-lg text-display-lg-mobile font-semibold leading-tight text-on-surface md:text-display-lg">
                        خدمات رقمية وتسويقية متخصصة لقطاع <span className="text-gradient-indigo">{industry.name}</span>
                    </h1>
                    <p className="mb-9 max-w-2xl font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                        {industry.description}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a href="#contact" className="rounded-full bg-inverse-primary px-7 py-4 font-label-md text-on-accent shadow-[var(--glow-primary-sm)] transition-colors hover:bg-primary">
                            ناقش متطلبات قطاعك
                        </a>
                        <a href="#priorities" className="rounded-full border border-line bg-surface/80 px-7 py-4 font-label-md text-on-surface transition-colors hover:border-primary hover:text-primary">
                            أولويات النجاح
                        </a>
                    </div>
                </div>
            </section>

            <section className="bg-surface py-section-padding-mobile sm:py-section-padding">
                <div className="mx-auto max-w-container-max px-margin-mobile sm:px-margin-desktop">
                    <div className="rounded-3xl border border-line bg-surface-container-low p-8 sm:p-12">
                        <h2 className="mb-6 font-display-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                            سياق السوق وسلوك العملاء في قطاع {industry.name}
                        </h2>
                        <div className="space-y-4 text-on-surface-variant text-body-lg leading-relaxed max-w-4xl">
                            {industry.context.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section id="priorities" className="bg-surface-container-low py-section-padding-mobile sm:py-section-padding">
                <div className="mx-auto max-w-container-max px-margin-mobile sm:px-margin-desktop">
                    <div className="mb-14 max-w-2xl">
                        <p className="mb-4 font-label-md text-sm uppercase tracking-widest text-primary">استراتيجية العمل</p>
                        <h2 className="font-display-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                            أولويات النمو لشركات {industry.name}
                        </h2>
                    </div>
                    <div className="grid gap-8 md:grid-cols-3">
                        {industry.priorities.map((item, index) => (
                            <div key={index} className="glass-panel rounded-2xl p-8 transition-transform hover:-translate-y-1">
                                <h3 className="font-headline-md text-xl text-on-surface mb-3">{item.title}</h3>
                                <p className="text-on-surface-variant text-body-md leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-section-padding-mobile sm:py-section-padding bg-surface">
                <div className="mx-auto max-w-container-max px-margin-mobile sm:px-margin-desktop">
                    <h2 className="mb-8 font-display-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                        الخدمات الموصى بها لهذا القطاع
                    </h2>
                    <div className="flex flex-wrap gap-4">
                        {industry.services.map((service, index) => (
                            <Link
                                key={index}
                                href={service.href}
                                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 font-label-md text-sm text-primary transition-colors hover:border-primary hover:bg-primary/10"
                            >
                                <span>{service.label}</span>
                                <span className="material-symbols-outlined text-base rtl:rotate-180">arrow_forward</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {related.length > 0 && (
                <section className="bg-surface-container-low py-section-padding-mobile sm:py-section-padding">
                    <div className="mx-auto max-w-container-max px-margin-mobile sm:px-margin-desktop">
                        <h2 className="mb-10 font-display-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                            قطاعات أخرى قد تهمك
                        </h2>
                        <div className="grid gap-6 md:grid-cols-3">
                            {related.map((rel) => (
                                <Link
                                    key={rel.slug}
                                    href={`/ar/industries/${rel.slug}`}
                                    className="glass-panel rounded-2xl p-7 transition-all hover:border-primary/40 block"
                                >
                                    <h3 className="font-headline-md text-xl text-on-surface mb-2">{rel.name}</h3>
                                    <p className="text-on-surface-variant text-sm line-clamp-2 leading-relaxed">{rel.description}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <CTASection
                badge="تواصل معنا"
                title={`ترغب في تنمية حصتك السوقية في قطاع ${industry.name}؟`}
                description="احجز جلسة استشارية مع خبرائنا المتخصصين في السوق السعودي لوضع خطة نمو تنافسية."
                buttonText="احجز استشارة استراتيجية"
                buttonHref="#contact"
            />
        </main>
    );
}
