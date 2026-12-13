import React from 'react';

export default function ValuesSection({ locale = "en" }: { locale?: "en" | "ar" }) {
    const isArabic = locale === "ar";
    const values = isArabic
        ? [
            { icon: "lightbulb", title: "الابتكار", description: "استكشاف آفاق جديدة في الذكاء الرقمي والهندسة التقنية." },
            { icon: "groups", title: "التعاون والشراكة", description: "العمل بروح الفريق الواحد مع فريقكم لمواءمة التنفيذ التقني مع الأهداف التجارية." },
            { icon: "verified", title: "النزاهة والشفافية", description: "شفافية تامة في تحليل البيانات وإعداد التقارير وتقديم الاستشارات الاستراتيجية." },
            { icon: "high_quality", title: "الجودة الفائقة", description: "حلول مصممة بدقة لضمان الاستقرار والأداء العالي والقابلية للتوسع." },
            { icon: "trending_up", title: "نجاح العميل", description: "نقيس أثرنا الحقيقي من خلال نمو أعمالك وترسيخ حضورك في السوق على المدى الطويل." },
            { icon: "sync", title: "التحسين المستمر", description: "نهج تطوري مستمر في التحسين يضمن مواكبة بنيتك الرقمية لتغيرات السوق." },
        ]
        : [
            { icon: "lightbulb", title: "Innovation", description: "Pioneering new frontiers in digital intelligence and technical architecture." },
            { icon: "groups", title: "Collaboration", description: "Partnering deeply with your team to align technical execution with business objectives." },
            { icon: "verified", title: "Integrity", description: "Uncompromising transparency in data modeling, reporting, and strategic advice." },
            { icon: "high_quality", title: "Quality", description: "Precision-engineered solutions built for stability, performance, and scale." },
            { icon: "trending_up", title: "Customer Success", description: "Measuring our impact through your growth and long-term market dominance." },
            { icon: "sync", title: "Continuous Improvement", description: "An iterative approach to optimization, ensuring your infrastructure evolves with the digital landscape." },
        ];

    return (
        <section className="py-section-padding-mobile sm:py-section-padding relative -top-20 -z-1 bg-mesh section-curve-top section-curve-bottom overflow-hidden" id="values">
            <div className="max-w-container-max mx-auto px-margin-mobile sm:px-margin-desktop">
                <div className="text-center mb-20">
                    <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-label-md border border-primary/20 backdrop-blur-sm">
                        {isArabic ? "قيمنا" : "OUR VALUES"}
                    </span>
                    <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6">
                        {isArabic ? "قيمنا الأساسية" : "Our Values"}
                    </h2>
                    <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
                        {isArabic
                            ? "نسترشد بالتزامنا الراسخ بالتميز التقني ونجاح عملائنا."
                            : "Guided by a commitment to technical excellence and client success."}
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {values.map((val) => (
                        <div key={val.title} className="glass-panel glass-panel-hover p-8 flex flex-col h-full rounded-3xl border border-line-subtle">
                            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary border border-primary/20">
                                <span className="material-symbols-outlined text-2xl">{val.icon}</span>
                            </div>
                            <h3 className="font-headline-md text-xl text-on-surface mb-4">{val.title}</h3>
                            <p className="font-body-md text-on-surface-variant">{val.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
