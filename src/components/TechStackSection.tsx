import React from 'react';

export default function TechStackSection({ locale = "en" }: { locale?: "en" | "ar" }) {
    const isArabic = locale === "ar";
    const stacks = [
        { label: isArabic ? "واجهات المستخدم" : "Frontend", items: ["React", "Next.js", "Tailwind"] },
        { label: isArabic ? "الأنظمة الخلفية" : "Backend", items: ["Node.js", "Python", "PostgreSQL"] },
        { label: isArabic ? "الذكاء الاصطناعي" : "AI/ML", items: ["PyTorch", "OpenAI", "TensorFlow"] },
        { label: isArabic ? "البنية السحابية" : "DevOps", items: ["AWS", "Docker", "Vercel"] },
    ];

    return (
        <section className="pt-[calc(var(--spacing-section-padding-mobile)+80px)] sm:pt-[calc(var(--spacing-section-padding)+80px)] relative -top-20 -z-1 pb-section-padding-mobile sm:pb-section-padding bg-mesh" id="tech-stack">
            <div className="max-w-container-max mx-auto px-margin-mobile sm:px-margin-desktop">
                <div className="text-center mb-10 sm:mb-20">
                    <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-label-md border border-primary/20 backdrop-blur-sm uppercase tracking-wider">
                        {isArabic ? "البنية التقنية" : "Infrastructure"}
                    </span>
                    <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6">
                        {isArabic ? "الأدوات والتقنيات" : "Tools & Technologies"}
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stacks.map((stack) => (
                        <div key={stack.label} className="glass-panel p-8 border border-line-subtle">
                            <p className="font-label-md text-primary uppercase tracking-wider text-xs mb-6">{stack.label}</p>
                            <div className="flex flex-wrap gap-4">
                                {stack.items.map((item) => (
                                    <span key={item} className="px-3 py-1 bg-line-subtle rounded-full text-sm text-on-surface-variant">{item}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
