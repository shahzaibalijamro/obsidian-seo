import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import CTASection from "@/components/CTASection";
import ListingCard from "@/components/ListingCard";
import { caseStudiesData } from "@/data/case-studies";
import { getCanonicalUrl } from "@/lib/seo";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return caseStudiesData.map((study) => ({
    id: study.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const caseStudy = caseStudiesData.find((s) => s.id === id);

  if (!caseStudy) {
    return {};
  }

  return {
    title: `${caseStudy.title} | دراسة حالة | نوى الرقمية`,
    description: caseStudy.excerpt,
    alternates: {
      canonical: getCanonicalUrl(`/ar/case-studies/${id}`),
      languages: {
        en: getCanonicalUrl(`/case-studies/${id}`),
        ar: getCanonicalUrl(`/ar/case-studies/${id}`),
        "x-default": getCanonicalUrl(`/case-studies/${id}`),
      },
    },
  };
}

export default async function ArabicSingleCaseStudyPage({ params }: PageProps) {
  const { id } = await params;
  const caseStudy = caseStudiesData.find((s) => s.id === id);

  if (!caseStudy) {
    notFound();
  }

  const relatedCaseStudies = caseStudiesData
    .filter((s) => s.category === caseStudy.category && s.id !== caseStudy.id)
    .slice(0, 3);

  if (relatedCaseStudies.length < 3) {
    const others = caseStudiesData
      .filter((s) => !relatedCaseStudies.find((r) => r.id === s.id) && s.id !== caseStudy.id)
      .slice(0, 3 - relatedCaseStudies.length);
    relatedCaseStudies.push(...others);
  }

  return (
    <main className="pt-32 pb-section-padding">
      <article className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <nav className="flex justify-center items-center space-x-2 rtl:space-x-reverse text-on-surface-variant font-label-md text-label-md uppercase tracking-widest mb-8">
            <Link href="/ar/case-studies" className="hover:text-primary transition-colors">
              دراسات الحالة
            </Link>
            <span className="material-symbols-outlined text-sm rtl:rotate-180">chevron_right</span>
            <span className="text-primary">{caseStudy.category}</span>
          </nav>

          <h1 className="font-headline-lg text-4xl md:text-6xl text-on-surface mb-6 max-w-4xl mx-auto tracking-tighter">
            {caseStudy.title}
          </h1>

          <p className="text-xl text-on-surface-variant leading-relaxed mb-12 max-w-2xl mx-auto">
            {caseStudy.excerpt}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-b border-on-surface/10 py-8 mt-8">
            <div className="flex flex-col items-center">
              <span className="font-label-md text-label-md text-primary uppercase tracking-widest mb-1">العميل</span>
              <span className="text-on-surface font-headline-md text-xl">{caseStudy.clientName}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-label-md text-label-md text-primary uppercase tracking-widest mb-1">القطاع</span>
              <span className="text-on-surface font-headline-md text-xl">{caseStudy.industry}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-label-md text-label-md text-primary uppercase tracking-widest mb-1">النتيجة الرئيسية</span>
              <span className="text-on-surface font-headline-md text-xl">{caseStudy.keyResult}</span>
            </div>
          </div>
        </div>

        {caseStudy.image && (
          <div className="w-full aspect-video rounded-xl overflow-hidden mb-section-padding border border-on-surface/10 relative group">
            <img
              src={caseStudy.image}
              alt={caseStudy.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-50 pointer-events-none"></div>
          </div>
        )}

        <div className="max-w-3xl mx-auto prose-custom font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
          <div dangerouslySetInnerHTML={{ __html: caseStudy.content }} />
        </div>
      </article>

      {relatedCaseStudies.length > 0 && (
        <section className="mt-section-padding max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <h3 className="font-headline-md text-headline-md text-on-surface mb-12 border-b border-on-surface/10 pb-4">
            مشاريع ودراسات حالة ذات صلة
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {relatedCaseStudies.map((study) => (
              <ListingCard
                key={study.id}
                {...study}
                linkPrefix="/ar/case-studies/"
              />
            ))}
          </div>
        </section>
      )}

      <CTASection
        badge="ابدأ مشروعك"
        title="هل تطمح لتحقيق نتائج مماثلة لأعمالك؟"
        description="تواصل مع فريقنا الاستشاري لبدء التخطيط لحملتك القادمة وتطوير منصتك الرقمية."
        buttonText="تواصل معنا اليوم"
        buttonHref="#contact"
      />
    </main>
  );
}
