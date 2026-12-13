import type { Metadata } from "next";
import { getCanonicalUrl } from "@/lib/seo";
import HeroSection from "@/components/HeroSection";
import TrustBadges from "@/components/TrustBadges";
import StatsSection from "@/components/StatsSection";
import AboutSection from "@/components/AboutSection";
import TimelineSection from "@/components/TimelineSection";
import MissionVisionSection from "@/components/MissionVisionSection";
import ValuesSection from "@/components/ValuesSection";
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
        <TimelineSection />
        <MissionVisionSection />
        <ValuesSection />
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
        <TeamSection />
        <AchievementsSection />
        <TechStackSection />
      </main>
      <BackToTop />
    </>
  );
}
