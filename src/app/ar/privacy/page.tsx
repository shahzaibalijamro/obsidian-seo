import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/seo";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
    title: "سياسة الخصوصية | نوى الرقمية",
    description: "اطلع على سياسة الخصوصية وبروتوكولات حوكمة وأمان البيانات في نوى الرقمية.",
    alternates: {
        canonical: getCanonicalUrl("/ar/privacy"),
        languages: {
            en: getCanonicalUrl("/privacy"),
            ar: getCanonicalUrl("/ar/privacy"),
            "x-default": getCanonicalUrl("/privacy"),
        },
    },
};

export default function ArabicPrivacyPolicyPage() {
    const directoryLinks = [
        { id: "introduction", label: "١. مقدمة وتمهيد" },
        { id: "collection", label: "٢. جمع البيانات والمعلومات" },
        { id: "utilization", label: "٣. كيفية استخدام البيانات" },
        { id: "security", label: "٤. البنية التحتية للأمان" },
        { id: "rights", label: "٥. حقوق المستخدم" }
    ];

    return (
        <LegalPageLayout
            title="سياسة الخصوصية"
            description="بروتوكول الخصوصية وحوكمة وحماية البيانات"
            lastUpdated="تاريخ التحديث الأخير: يناير ٢٠٢٦"
            directoryLinks={directoryLinks}
            directoryTitle="فهرس السياسة"
        >
            {/* Section 1 */}
            <article className="scroll-mt-32" id="introduction">
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6 border-b border-outline-variant/30 pb-4">
                    <span className="text-primary font-bold">١.</span> مقدمة عامة
                </h2>
                <div className="prose-custom max-w-none font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                        تلتزم نوى الرقمية بأعلى معايير حماية البيانات والخصوصية وفقاً للأنظمة واللوائح المعمول بها في المملكة العربية السعودية (نظام حماية البيانات الشخصية PDPL). نحن نرى الخصوصية التزاماً أساسياً ينعكس على كل نظام رقمي نبنيه لعملائنا وشركائنا.
                    </p>
                </div>
            </article>

            {/* Section 2 */}
            <article className="scroll-mt-32" id="collection">
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-8 border-b border-outline-variant/30 pb-4">
                    <span className="text-primary font-bold">٢.</span> جمع البيانات والمعلومات
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                    نجمع البيانات الضرورية فقط لتقديم خدماتنا الاستشارية والتسويقية والبرمجية بأعلى كفاءة ممكنة.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="glass-panel p-8 rounded-xl transition-all duration-300">
                        <h3 className="font-headline-md text-lg text-primary mb-3">بيانات التواصل المباشر</h3>
                        <p className="text-body-md text-on-surface-variant">الاسم، البريد الإلكتروني، رقم الجوال، واسم المنشأة لغرض الرد على الاستفسارات وإعداد عروض الأسعار.</p>
                    </div>
                    <div className="glass-panel p-8 rounded-xl transition-all duration-300">
                        <h3 className="font-headline-md text-lg text-primary mb-3">بيانات التفاعل التقني</h3>
                        <p className="text-body-md text-on-surface-variant">سجلات تصفح الموقع، الكوكيز التحليلية، ونوع المتصفح لتحسين تجربة التصفح وسرعة الأداء.</p>
                    </div>
                </div>
            </article>

            {/* Section 3 */}
            <article className="scroll-mt-32" id="utilization">
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6 border-b border-outline-variant/30 pb-4">
                    <span className="text-primary font-bold">٣.</span> كيفية استخدام البيانات
                </h2>
                <div className="prose-custom max-w-none font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                        تُستخدم البيانات حصراً لأغراض تحسين خدماتنا وتقديم التقارير والاستشارات وتطوير المنتجات الرقمية المطلوبة من العميل. لا نقوم ببيع أو تأجير أي بيانات شخصية لأي طرف ثالث تحت أي ظرف.
                    </p>
                </div>
            </article>

            {/* Section 4 */}
            <article className="scroll-mt-32" id="security">
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6 border-b border-outline-variant/30 pb-4">
                    <span className="text-primary font-bold">٤.</span> البنية التحتية للأمان
                </h2>
                <div className="prose-custom max-w-none font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                        نطبق بروتوكولات تشفير متقدمة (TLS / SSL) وجدران حماية معتمدة سحابياً لضمان سلامة كافة البيانات المخزنة وتدفقها بأمان عبر شبكاتنا.
                    </p>
                </div>
            </article>

            {/* Section 5 */}
            <article className="scroll-mt-32" id="rights">
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6 border-b border-outline-variant/30 pb-4">
                    <span className="text-primary font-bold">٥.</span> حقوق المستخدم
                </h2>
                <div className="prose-custom max-w-none font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                    <p>
                        يحق لك في أي وقت طلب الاطلاع على بياناتك أو تصحيحها أو حذفها عبر التواصل معنا عبر البريد الإلكتروني: <a href="mailto:contact@nawadigital.me" className="text-primary underline">contact@nawadigital.me</a>.
                    </p>
                </div>
            </article>
        </LegalPageLayout>
    );
}
