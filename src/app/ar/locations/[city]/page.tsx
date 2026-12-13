import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import { arLocationPages } from "@/data/ar/locations";
import { getCanonicalUrl } from "@/lib/seo";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

const arServiceGroups = [
    { title: "محركات البحث", icon: "travel_explore", description: "ساعد العملاء في العثور على خدماتك عند بحثهم على جوجل وخرائط جوجل.", links: [{ label: "تحسين محركات البحث (سيو)", href: "/ar/services/search-engine-optimization" }] },
    { title: "وسائل التواصل", icon: "campaign", description: "اربط حملاتك وتواصلك اليومي برحلة عميل واضحة ومقنعة.", links: [{ label: "التسويق عبر وسائل التواصل", href: "/ar/services/social-media-marketing" }] },
    { title: "صناعة المحتوى", icon: "edit_note", description: "اشرح خدماتك بصفحات ورسائل مصممة وفق اهتمامات جمهورك.", links: [{ label: "كتابة المحتوى", href: "/ar/services/content-writing" }] },
    { title: "الذكاء الاصطناعي والأتمتة", icon: "psychology", description: "وظّف الأدوات الذكية لأتمتة خدمة العملاء والرد على الاستفسارات فورياً.", links: [{ label: "دمج الذكاء الاصطناعي", href: "/ar/services/ai-integration" }] },
    { title: "التطوير والبرمجة", icon: "code", description: "ابنِ منصة وتطبيقاً رقمياً يعزز مكانتك ويضاعف مبيعاتك.", links: [{ label: "تطوير المواقع", href: "/ar/services/web-development" }, { label: "تطوير ووردبريس", href: "/ar/services/wordpress-development" }] },
];

export function generateStaticParams() {
    return arLocationPages.map(({ slug }) => ({ city: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { city } = await params;
    const location = arLocationPages.find(({ slug }) => slug === city);
    if (!location) notFound();
    return {
        title: `خدمات التسويق الرقمي وتطوير الويب في ${location.name} | نوى الرقمية`,
        description: location.description,
        alternates: {
            canonical: getCanonicalUrl(`/ar/locations/${city}`),
            languages: {
                en: getCanonicalUrl(`/locations/${city}`),
                ar: getCanonicalUrl(`/ar/locations/${city}`),
                "x-default": getCanonicalUrl(`/locations/${city}`),
            },
        },
    };
}

export default async function ArabicLocationCityPage({ params }: Props) {
    const { city } = await params;
    const location = arLocationPages.find(({ slug }) => slug === city);
    if (!location) notFound();
    const nearbyPages = arLocationPages.filter(({ slug }) => slug !== city);

    return (
        <main>
            <section className="relative overflow-hidden bg-mesh pb-24 pt-36 sm:pb-32 sm:pt-44">
                <div className="pointer-events-none absolute -start-24 top-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[100px]" />
                <div className="relative mx-auto grid max-w-container-max items-center gap-12 px-margin-mobile sm:px-margin-desktop lg:grid-cols-[1.15fr_0.85fr]">
                    <div>
                        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-on-surface-variant">
                            <Link href="/ar" className="hover:text-primary transition-colors">الرئيسية</Link>
                            <span aria-hidden="true" className="material-symbols-outlined text-base rtl:rotate-180">chevron_right</span>
                            <Link href="/ar/locations" className="hover:text-primary transition-colors">المدن والمناطق</Link>
                            <span aria-hidden="true" className="material-symbols-outlined text-base rtl:rotate-180">chevron_right</span>
                            <span className="text-primary font-medium">{location.name}</span>
                        </nav>
                        <p className="mb-6 inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 font-label-md text-sm uppercase tracking-widest text-primary">
                            منطقة خدمة نوى • {location.name}
                        </p>
                        <h1 className="mb-7 max-w-3xl font-display-lg text-display-lg-mobile font-semibold leading-tight text-on-surface md:text-display-lg">
                            {location.heroLead} <span className="text-gradient-indigo">{location.heroHighlight}</span>
                        </h1>
                        <p className="mb-9 max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
                            {location.description}
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <a href="#contact" className="rounded-full bg-inverse-primary px-7 py-4 font-label-md text-on-accent shadow-[var(--glow-primary-sm)] transition-colors hover:bg-primary">
                                استشارة مجانية لمشروعك في {location.name}
                            </a>
                            <a href="#priorities" className="rounded-full border border-line bg-surface/80 px-7 py-4 font-label-md text-on-surface transition-colors hover:border-primary hover:text-primary">
                                أولويات النمو
                            </a>
                        </div>
                    </div>

                    <div className="rounded-3xl border border-line bg-surface/90 p-8 shadow-sm backdrop-blur-xl sm:p-10">
                        <h2 className="mb-3 font-headline-md text-2xl text-on-surface">{location.contextTitle}</h2>
                        <div className="space-y-4 text-on-surface-variant">
                            {location.contextParagraphs.map((paragraph, index) => (
                                <p key={index} className="leading-7">{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section id="priorities" className="py-section-padding-mobile sm:py-section-padding bg-surface">
                <div className="mx-auto max-w-container-max px-margin-mobile sm:px-margin-desktop">
                    <div className="mb-14 max-w-2xl">
                        <p className="mb-4 font-label-md text-sm uppercase tracking-widest text-primary">ركائز النجاح</p>
                        <h2 className="font-display-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                            أولويات النمو للشركات في {location.name}
                        </h2>
                    </div>
                    <div className="grid gap-8 md:grid-cols-3">
                        {location.priorities.map((item, index) => (
                            <div key={index} className="glass-panel rounded-2xl p-8 transition-transform hover:-translate-y-1">
                                <span className="material-symbols-outlined text-3xl text-primary mb-4 block">{item.icon}</span>
                                <h3 className="font-headline-md text-xl text-on-surface mb-3">{item.title}</h3>
                                <p className="text-on-surface-variant text-body-md leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-surface-container-low py-section-padding-mobile sm:py-section-padding">
                <div className="mx-auto max-w-container-max px-margin-mobile sm:px-margin-desktop">
                    <div className="mb-12 max-w-2xl">
                        <h2 className="font-display-lg text-headline-lg-mobile text-on-surface sm:text-headline-lg">
                            الخدمات المتوفرة في {location.name}
                        </h2>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {arServiceGroups.map((group, index) => (
                            <div key={index} className="rounded-2xl border border-line bg-surface p-7 flex flex-col justify-between">
                                <div>
                                    <span className="material-symbols-outlined text-primary text-2xl mb-3 block">{group.icon}</span>
                                    <h3 className="font-headline-md text-xl text-on-surface mb-2">{group.title}</h3>
                                    <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">{group.description}</p>
                                </div>
                                <div className="space-y-2">
                                    {group.links.map((link, lIndex) => (
                                        <Link key={lIndex} href={link.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                                            <span>{link.label}</span>
                                            <span className="material-symbols-outlined text-base rtl:rotate-180">arrow_forward</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {location.faqs.length > 0 && (
                <FAQSection
                    badge="الأسئلة الشائعة"
                    title={`أسئلة شائعة عن التسويق في ${location.name}`}
                    faqs={location.faqs}
                />
            )}

            <CTASection
                badge="ابدأ الآن"
                title={`جاهز لتنمية أعمالك في ${location.name}؟`}
                description="دعنا نناقش أهدافك ونضع استراتيجية تسويقية وتقنية مخصصة تزيد من مبيعاتك وأرباحك."
                buttonText="احجز استشارة مجانية"
                buttonHref="#contact"
            />
        </main>
    );
}
