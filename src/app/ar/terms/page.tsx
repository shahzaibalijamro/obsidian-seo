import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/seo";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
    title: "الشروط والأحكام | نوى الرقمية",
    description: "اطلع على الشروط والأحكام الخاصة بخدمات واستشارات وتطوير نوى الرقمية.",
    alternates: {
        canonical: getCanonicalUrl("/ar/terms"),
        languages: {
            en: getCanonicalUrl("/terms"),
            ar: getCanonicalUrl("/ar/terms"),
            "x-default": getCanonicalUrl("/terms"),
        },
    },
};

export default function ArabicTermsPage() {
    const directoryLinks = [
        { id: "agreement", label: "١. الاتفاقية ونطاق الخدمة" },
        { id: "intellectual-property", label: "٢. الملكية الفكرية" },
        { id: "commitments", label: "٣. التزامات العميل" },
        { id: "payments", label: "٤. الدفعات والمستحقات" },
        { id: "governing-law", label: "٥. القانون الواجب التطبيق" }
    ];

    return (
        <LegalPageLayout
            title="الشروط والأحكام"
            description="إطار العمل والتعاقد لخدمات نوى الرقمية"
            lastUpdated="تاريخ التحديث الأخير: يناير ٢٠٢٦"
            directoryLinks={directoryLinks}
            directoryTitle="فهرس الشروط"
        >
            <article className="scroll-mt-32" id="agreement">
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6 border-b border-outline-variant/30 pb-4">
                    <span className="text-primary font-bold">١.</span> الاتفاقية ونطاق الخدمة
                </h2>
                <div className="prose-custom max-w-none font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                        تحكم هذه الشروط والأحكام استخدام موقع نوى الرقمية والتعاقد على خدمات التسويق، المحتوى، أتمتة الذكاء الاصطناعي، وتطوير البرمجيات والمواقع. يخضع كل مشروع لاتفاقية نطاق عمل تفصيلية (SOW) مستقلة.
                    </p>
                </div>
            </article>

            <article className="scroll-mt-32" id="intellectual-property">
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6 border-b border-outline-variant/30 pb-4">
                    <span className="text-primary font-bold">٢.</span> الملكية الفكرية
                </h2>
                <div className="prose-custom max-w-none font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                        تنتقل ملكية كافة المخرجات البرمجية، التصاميم، والمحتوى المطور خصيصاً للعميل إلى العميل فور سداد المستحقات المالية المتفق عليها، مع احتفاظ نوى بحق الإشارة إلى المشروع ضمن سابقة أعمالها ما لم يتم الاتفاق على خلاف ذلك كتابةً.
                    </p>
                </div>
            </article>

            <article className="scroll-mt-32" id="commitments">
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6 border-b border-outline-variant/30 pb-4">
                    <span className="text-primary font-bold">٣.</span> التزامات العميل
                </h2>
                <div className="prose-custom max-w-none font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                        يلتزم العميل بتوفير الأصول والموافقات والمعلومات المطلوبة في المواعيد المحددة لضمان سير المشروع وفق الجدول الزمني المتفق عليه.
                    </p>
                </div>
            </article>

            <article className="scroll-mt-32" id="payments">
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6 border-b border-outline-variant/30 pb-4">
                    <span className="text-primary font-bold">٤.</span> الدفعات والمستحقات
                </h2>
                <div className="prose-custom max-w-none font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                        تتم كافة المعاملات المالية بالريال السعودي أو الدولار الأمريكي وفق الفواتير الصادرة وجدول الدفعات المحدد في عقد المشروع.
                    </p>
                </div>
            </article>

            <article className="scroll-mt-32" id="governing-law">
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6 border-b border-outline-variant/30 pb-4">
                    <span className="text-primary font-bold">٥.</span> القانون الواجب التطبيق
                </h2>
                <div className="prose-custom max-w-none font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                        تخضع هذه الاتفاقية والشروط وتُفسر وفقاً للأنظمة واللوائح المعتمدة في المملكة العربية السعودية، وتختص المحاكم التجارية بالمملكة بالفصل في أي نزاع ينشأ عنها.
                    </p>
                </div>
            </article>
        </LegalPageLayout>
    );
}
