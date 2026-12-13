import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/seo";
import HeroSection from "@/components/HeroSection";
import TrustBadges from "@/components/TrustBadges";
import StatsSection from "@/components/StatsSection";
import AboutSection from "@/components/AboutSection";
import TimelineSection from "@/components/TimelineSection";
import MissionVisionSection from "@/components/MissionVisionSection";
import ValuesSection from "@/components/ValuesSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import TeamSection from "@/components/TeamSection";
import AchievementsSection from "@/components/AchievementsSection";
import TechStackSection from "@/components/TechStackSection";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "من نحن | نوى الرقمية",
  description: "تعرف على رؤية نوى الرقمية وفريقها ومنهجيتها المتطورة في التسويق الرقمي، أتمتة الذكاء الاصطناعي، وتطوير الويب في السعودية.",
  alternates: {
    canonical: getCanonicalUrl("/ar/about"),
    languages: {
      en: getCanonicalUrl("/about"),
      ar: getCanonicalUrl("/ar/about"),
      "x-default": getCanonicalUrl("/about"),
    },
  },
};

export default function ArabicAboutPage() {
  return (
    <>
      <main>
        <HeroSection
          badgeText="رؤية نوى"
          title={
            <>
              نهندس مستقبل <span className="text-gradient-indigo">السلطة الرقمية والريادة.</span>
            </>
          }
          description="تعمل نوى الرقمية عند نقطة التقاء التميز الإبداعي والتفوق التقني. نبني البنية التحتية الذكية التي تمكّن قادة السوق من تصدر المشهد الرقمي بدقة استثنائية مبنية على البيانات."
          buttons={[
            { text: "قصتنا ومنهجيتنا", href: "#services", variant: "primary", icon: "arrow_forward" },
            { text: "تواصل مع المستشارين", href: "#contact", variant: "secondary" }
          ]}
        />
        <TrustBadges heading="شريك استراتيجي للشركات الرائدة في السعودية" />
        <StatsSection
          stats={[
            { value: "+35", label: "مشروع ناجح منجز" },
            { value: "+18", label: "شريك وعميل موثوق" },
            { value: "%89", label: "نسبة استمرارية ورضا العملاء" },
            { value: "17", label: "قطاع وسوق متخصص في المملكة" }
          ]}
        />
        <AboutSection
          badgeText="نظرة عامة على الشركة"
          title={
            <>
              نصمم مستقبل <span className="text-gradient-indigo">التأثير الرقمي المستدام</span>
            </>
          }
          paragraphs={[
            "تأسست نوى لتقديم نموذج وكالة تسويق رقمي وتقني جديد كلياً في السعودية والخليج، يكسر الحواجز التقليدية بين التسويق، وصناعة المحتوى، والحلول البرمجية.",
            "نؤمن بأن كل تجربة رقمية ناجحة تبدأ من فهم عميق للعميل وتنتهي بتحقيق مبيعات مؤكدة، لذلك نبني منظومات تسويقية مخصصة تحقق لك عائداً مضاعفاً."
          ]}
          buttonText="استكشف حلولنا"
          buttonHref="/ar/services/search-engine-optimization"
          imageSrc="https://res.cloudinary.com/dacvedc6z/image/upload/v1791054348/digital_marketing_agency_in_saudi_arabia_absg1s.webp"
          imageAlt="عن نوى الرقمية"
        />
        <TimelineSection locale="ar" />
        <MissionVisionSection locale="ar" />
        <ValuesSection locale="ar" />

        <section className="py-section-padding-mobile sm:py-section-padding bg-mesh section-curve-top" id="why-choose-us">
          <div className="max-w-container-max mx-auto px-margin-mobile sm:px-margin-desktop">
            <div className="text-center mb-20">
              <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-label-md border border-primary/20 backdrop-blur-sm uppercase tracking-wider">
                الخبرة. الدقة. الشفافية.
              </span>
              <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6">
                لماذا تختار نوى؟
              </h2>
              <p className="font-body-lg text-on-surface-variant max-w-3xl mx-auto">
                نجمع بين الإتقان التقني العميق والنهج المتمحور حول العميل لتقديم سلطة رقمية راسخة لأكثر العلامات التجارية طموحاً.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="glass-panel glass-panel-hover p-8 flex flex-col h-full rounded-3xl border border-line-subtle">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary border border-primary/20">
                  <span className="material-symbols-outlined text-2xl">history_edu</span>
                </div>
                <h3 className="font-headline-md text-xl text-on-surface mb-4">الخبرة العملية</h3>
                <p className="font-body-md text-on-surface-variant">عقد من الخبرة في هندسة التفوق الرقمي لكبرى المؤسسات والشركات الرائدة.</p>
              </div>
              <div className="glass-panel glass-panel-hover p-8 flex flex-col h-full rounded-3xl border border-line-subtle">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary border border-primary/20">
                  <span className="material-symbols-outlined text-2xl">architecture</span>
                </div>
                <h3 className="font-headline-md text-xl text-on-surface mb-4">الخبرة التقنية</h3>
                <p className="font-body-md text-on-surface-variant">إتقان معماري عميق عبر تحسين محركات البحث، ودمج الذكاء الاصطناعي، ونمذجة البيانات المعقدة.</p>
              </div>
              <div className="glass-panel glass-panel-hover p-8 flex flex-col h-full rounded-3xl border border-line-subtle">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary border border-primary/20">
                  <span className="material-symbols-outlined text-2xl">settings_suggest</span>
                </div>
                <h3 className="font-headline-md text-xl text-on-surface mb-4">حلول مخصصة</h3>
                <p className="font-body-md text-on-surface-variant">منظومات رقمية مصممة خصيصاً لتحديات قطاعك وأهدافك التنافسية للنمو.</p>
              </div>
              <div className="glass-panel glass-panel-hover p-8 flex flex-col h-full rounded-3xl border border-line-subtle">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary border border-primary/20">
                  <span className="material-symbols-outlined text-2xl">visibility</span>
                </div>
                <h3 className="font-headline-md text-xl text-on-surface mb-4">تواصل شفاف</h3>
                <p className="font-body-md text-on-surface-variant">وصول فوري وشفاف لنماذج البيانات ودورات التنفيذ؛ ترى كل ما نراه لحظة بلحظة.</p>
              </div>
              <div className="glass-panel glass-panel-hover p-8 flex flex-col h-full rounded-3xl border border-primary/20 bg-primary/5 md:col-span-2 lg:col-span-1">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary border border-primary/20">
                  <span className="material-symbols-outlined text-2xl">handshake</span>
                </div>
                <h3 className="font-headline-md text-xl text-on-surface mb-4">نهج يركز على العميل</h3>
                <p className="font-body-md text-on-surface-variant">لا نبني أنظمة فحسب؛ بل نتشارك مع قيادة مؤسستك لهندسة ريادة سوقية طويلة الأمد.</p>
              </div>
            </div>
          </div>
        </section>

        <ServicesSection
          theme="dark"
          page="about"
          badgeText="قدراتنا"
          title="خدماتنا"
          description="من الهندسة المعمارية للأنظمة إلى النمو التسويقي التكتيكي، نقدم حلولاً رقمية مصممة بدقة للشركات الحديثة."
          services={[
            { icon: "terminal", title: "تطوير البرمجيات", description: "حلول برمجية مخصصة للمؤسسات مبنية بهياكل قابلة للتوسع وبروتوكولات أمان صارمة." },
            { icon: "language", title: "تطوير المواقع", description: "منظومات ويب متجاوبة وعالية الأداء مصممة للسرعة وسهولة الوصول وتحسين التحويل." },
            { icon: "smartphone", title: "تطوير التطبيقات", description: "تطبيقات جوال أصلية ومتعددة المنصات مصممة لتجربة مستخدم سلسة واستقرار تقني عالٍ." },
            { icon: "psychology", title: "دمج الذكاء الاصطناعي", description: "نشر نماذج تعلم الآلة والذكاء الاصطناعي المتقدمة لأتمتة سير العمل وتعزيز ذكاء البيانات." },
            { icon: "search", title: "تصدر محركات البحث", description: "تحسين محركات بحث على مستوى البنية التحتية مصمم لترسيخ سلطة عضوية راسخة." },
            { icon: "share", title: "التسويق عبر التواصل", description: "تموضع استراتيجي للعلامة التجارية وتفاعل مجتمعي عبر المنصات الاجتماعية المؤثرة." },
            { icon: "ads_click", title: "خدمات التسويق الرقمي", description: "محرك نمو متكامل يجمع بين إعلانات البحث، واستراتيجية المحتوى، والتسويق القائم على البيانات.", colSpan: "lg:col-span-3", showIconLeft: true }
          ]}
        />

        <ProcessSection
          layout="up-down"
          badgeText="منهجية العمل"
          title="كيف نعمل لتحقيق أهدافك؟"
          description="منهجية دقيقة قابلة للقياس تركز على النتائج الملموسة والنمو المتواصل."
          steps={[
            { number: "01", icon: "search", title: "الاستكشاف والتحليل", description: "نتعرف بعمق على طبيعة عملك، عملائك، ومنافسيك في السوق المحلي." },
            { number: "02", icon: "architecture", title: "بناء الخطة الاستراتيجية", description: "نحدد الفرص الأكثر ربحية ونرسم خارطة طريق واضحة." },
            { number: "03", icon: "auto_awesome", title: "التنفيذ المتخصص", description: "يتولى خبراؤنا التنفيذ عبر قنوات السيو، الإعلانات، المحتوى، والبرمجة." },
            { number: "04", icon: "rocket_launch", title: "القياس والتحسين المستمر", description: "نحلل الأداء ونطور النتائج باستمرار لتعظيم الأرباح." }
          ]}
        />
        <TeamSection locale="ar" />
        <AchievementsSection locale="ar" />
        <TechStackSection locale="ar" />
      </main>
      <BackToTop />
    </>
  );
}
