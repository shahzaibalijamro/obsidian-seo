import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProcessSection from "@/components/ProcessSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import IndustriesSection from "@/components/IndustriesSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import BackToTop from "@/components/BackToTop";
import { getCanonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
    title: "شركة تحسين محركات البحث في السعودية (سيو) | سيو مدعوم بالذكاء الاصطناعي",
    description: "نمِّ أعمالك مع أفضل شركة سيو في السعودية. تصدر نتائج محركات البحث على جوجل، واستقطب عملاء مؤهلين ومبيعات مستدامة باستراتيجيات تحسين محركات البحث المتقدمة.",
    alternates: {
        canonical: getCanonicalUrl("/ar/services/search-engine-optimization"),
        languages: {
            en: getCanonicalUrl("/services/search-engine-optimization"),
            ar: getCanonicalUrl("/ar/services/search-engine-optimization"),
            "x-default": getCanonicalUrl("/services/search-engine-optimization"),
        },
    },
};

const arSeoFaqs = [
    {
        question: "كيف تساعد خدمات السيو (SEO) في السعودية على نمو شركتك؟",
        answer: "نجمع بين إصلاح المشاكل التقنية في الموقع، استهداف الكلمات الدلالية الأكثر ربحية، السيو المحلي للخرائط، والتحليلات المدعومة بالذكاء الاصطناعي لتصدر نتائج البحث وجلب عملاء جاهزين للشراء."
    },
    {
        question: "ما الذي يجعل نوى أفضل شركة سيو في السعودية؟",
        answer: "نجمع بين العمق التقني البرمجي، الفهم الدقيق للسوق السعودي وسلوك البحث المحلي، الشفافية التامة في التقارير، والتهيئة لمحركات بحث الذكاء الاصطناعي مثل ChatGPT وGemini."
    },
    {
        question: "هل تقدمون خدمات سيو محلي في مدن المملكة المختلفة؟",
        answer: "نعم، نهيئ ملفات جوجل للأعمال (Google Business Profile) وصفحات الهبوط المخصصة لكل مدينة في الرياض، جدة، الدمام، مكة، والمدينة المنورة لضمان عثور العملاء القريبين عليك بسهولة."
    },
    {
        question: "كيف توظفون الذكاء الاصطناعي في خدمات السيو؟",
        answer: "نستخدم نماذج ذكاء اصطناعي متطورة لتجميع الكلمات المفتاحية وتحليل فجوات المحتوى وسلوك المنافسين بسرعة مضاعفة، بينما يتولى خبراؤنا البشريون مراجعة وتوجيه وتنفيذ الاستراتيجية بجودة فائقة."
    },
    {
        question: "كم يستغرق السيو لإظهار نتائج ملموسة؟",
        answer: "تظهر التحسينات الأولية وتصحيحات السيو التقني خلال 4 إلى 8 أسابيع، بينما يتحقق التصدر الكامل وزيادة المبيعات والزيارات العضوية الكبيرة خلال 3 إلى 6 أشهر من العمل المستمر."
    },
];

export default function ArabicSEOPage() {
    return (
        <>
            <main>
                <HeroSection
                    badgeText="سيو مدعوم بالذكاء الاصطناعي • تصدر نتائج البحث"
                    title={
                        <>
                            شركة سيو في السعودية <span className="text-gradient-indigo">لتصدر نتائج البحث وجلب العملاء</span>
                        </>
                    }
                    description="نساعد الشركات السعودية على مضاعفة زياراتها العضوية وتصدر نتائج جوجل للكلمات الأكثر ربحية عبر تحسين محركات البحث التقني، السيو المحلي، وصناعة المحتوى التنافسي."
                    buttons={[
                        { text: "طلب فحص مجاني لموقعك (SEO Audit)", href: "#contact", variant: "primary", icon: "arrow_forward" },
                        { text: "خطة العمل والمنهجية", href: "#process", variant: "secondary" }
                    ]}
                />

                <StatsSection
                    stats={[
                        { value: "+180%", label: "متوسط نمو الزيارات العضوية" },
                        { value: "#1", label: "تصدر نتائج الكلمات الرئيسية" },
                        { value: "+35", label: "موقع تصدر الصفحة الأولى" },
                        { value: "%89", label: "معدل استمرار العملاء" }
                    ]}
                />

                <AboutSection
                    badgeText="منهجيتنا في السيو"
                    title={<>سيو مبني على <span className="text-gradient-indigo">النتائج التجارية الفعلية</span></>}
                    paragraphs={[
                        "في نوى، لا ننظر للسيو كمجرد كلمات مفتاحية عشوائية، بل كبنية تحتية هندسية تبني سلطة رقمية لعلامتك التجارية تجعل جوجل يثق بموقعك ويرشحه دائماً في الصدارة.",
                        "نحلل نية الباحث السعودي بدقة، ونحسن سرعة وتجربة الموقع على الجوال، وننشئ محتوى معمقاً يجيب عن استفسارات العملاء ويقودهم مباشرة للتواصل أو الشراء."
                    ]}
                    buttonText="احجز استشارة سيو مجانية"
                    buttonHref="#contact"
                    imageSrc="https://res.cloudinary.com/dacvedc6z/image/upload/v1791054348/digital_marketing_agency_in_saudi_arabia_absg1s.webp"
                    imageAlt="شركة تحسين محركات البحث في السعودية"
                />

                <ProcessSection
                    layout="up-down"
                    badgeText="خارطة الطريق"
                    title="مراحل تحسين محركات البحث لموقعك"
                    description="خطة سيو متكاملة تنقل موقعك من الصفحات المتأخرة إلى قمة نتائج البحث."
                    steps={[
                        { number: "01", icon: "search", title: "الفحص التقني الشامل", description: "فحص كافة أخطاء الأرشفة، سرعة الموقع، الكود البرمجي، وتجربة الجوال." },
                        { number: "02", icon: "psychology", title: "دراسة الكلمات والمنافسين", description: "اكتشاف الكلمات الدلالية الأعلى بحثاً والأكثر توليداً للمبيعات في السوق السعودي." },
                        { number: "03", icon: "edit_document", title: "التهيئة الداخلية والمحتوى", description: "تحسين العناوين، الأوصاف، الروابط الداخلية، وصياغة مقالات تفوق محتوى المنافسين." },
                        { number: "04", icon: "link", title: "بناء الروابط والسيو المحلي", description: "تعزيز سلطة الموقع عبر باكلينك قوي وتهيئة خرائط جوجل في المدن المستهدفة." }
                    ]}
                />

                <FAQSection
                    badge="الأسئلة الشائعة"
                    title="أسئلة شائعة عن السيو في السعودية"
                    faqs={arSeoFaqs}
                />

                <CTASection
                    badge="ابدأ الآن"
                    title="جاهز لتصدر نتائج البحث في السعودية؟"
                    description="احصل على فحص سيو مجاني لموقعك وتحليل دقيق لمنافسيك لنبدأ معاً رحلة الصدارة."
                    buttonText="طلب فحص السيو المجاني"
                    buttonHref="#contact"
                />
            </main>
            <BackToTop />
        </>
    );
}
