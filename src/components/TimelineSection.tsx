import React from 'react';

export default function TimelineSection({ locale = "en" }: { locale?: "en" | "ar" }) {
    const isArabic = locale === "ar";
    const items = isArabic
        ? [
            { year: "2018", title: "البداية والتأسيس", description: "تأسسنا كمجموعة متخصصة في تحسين محركات البحث التقني وبناء السيطرة على البنية التحتية الرقمية.", highlight: false },
            { year: "2020", title: "دمج الذكاء الاصطناعي", description: "توسعنا في نمذجة البيانات المدعومة بالذكاء الاصطناعي وتحليلات البحث التنبؤية.", highlight: false },
            { year: "2022", title: "التوسع الإقليمي والعالمي", description: "وسّعنا عملياتنا لخدمة كبرى الشركات المالية والتقنية عبر 3 قارات.", highlight: false },
            { year: "2024", title: "منظومة نوى المتكاملة", description: "إطلاق منظومة نوى الرقمية الموحدة التي تجمع بين روعة التصميم والدقة الهندسية التقنية.", highlight: true },
        ]
        : [
            { year: "2018", title: "The Genesis", description: "Founded as a technical SEO collective focused on infrastructure-level dominance.", highlight: false },
            { year: "2020", title: "Intelligence Integration", description: "Expanded into AI-driven data modeling and predictive search analytics.", highlight: false },
            { year: "2022", title: "Global Command", description: "Scaled operations to serve Tier-1 financial and tech enterprises across 3 continents.", highlight: false },
            { year: "2024", title: "The Nexus", description: "Launching the unified Nawa Digital ecosystem, merging design brilliance with technical precision.", highlight: true },
        ];

    return (
        <section className="py-section-padding-mobile sm:py-section-padding-mobile sm:py-section-padding bg-mesh section-curve-top section-curve-bottom" id="timeline">
            <div className="max-w-container-max mx-auto px-margin-mobile sm:px-margin-desktop">
                <div className="text-center mb-20">
                    <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-label-md border border-primary/20 backdrop-blur-sm">
                        {isArabic ? "مسيرتنا" : "OUR JOURNEY"}
                    </span>
                    <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6">
                        {isArabic ? "من البرمجة إلى الريادة: تطور نوى الرقمية." : "From Code to Command: The Evolution of Nawa."}
                    </h2>
                    <p className="font-body-lg text-on-surface-variant max-w-3xl mx-auto">
                        {isArabic
                            ? "ما بدأ كشركة متخصصة في السيو التقني تطور اليوم إلى وكالة متكاملة للسلطة الرقمية. واصلنا باستمرار توسيع آفاق الممكن عند نقطة التقاء البنية التحتية والذكاء الاصطناعي."
                            : "What began as a boutique technical SEO firm has evolved into a full-spectrum digital authority agency. We have consistently pushed the boundaries of what's possible at the intersection of infrastructure and intelligence."}
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {items.map((item) => (
                        <div
                            key={item.year}
                            className={`glass-panel glass-panel-hover p-8 flex flex-col h-full rounded-3xl border ${item.highlight ? "border-primary/20 bg-primary/5" : "border-line-subtle"}`}
                        >
                            <div className={`${item.highlight ? "text-gradient-indigo" : "text-primary"} font-display-lg text-2xl mb-4`}>{item.year}</div>
                            <h3 className="font-headline-md text-xl text-on-surface mb-4">{item.title}</h3>
                            <p className="font-body-md text-on-surface-variant">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
