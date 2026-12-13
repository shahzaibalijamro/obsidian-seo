import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FocusedServicePage from "@/components/FocusedServicePage";
import { remainingServices } from "@/data/remaining-services";
import { getCanonicalUrl } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return remainingServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const content = remainingServices.find((service) => service.slug === slug);
    if (!content) notFound();
    return {
        title: `خدمات ${content.name} في المملكة العربية السعودية | نوى الرقمية`,
        description: content.description,
        alternates: {
            canonical: getCanonicalUrl(`/ar/services/${slug}`),
            languages: {
                en: getCanonicalUrl(`/services/${slug}`),
                ar: getCanonicalUrl(`/ar/services/${slug}`),
                "x-default": getCanonicalUrl(`/services/${slug}`),
            },
        },
    };
}

export default async function ArabicServicePage({ params }: Props) {
    const { slug } = await params;
    const content = remainingServices.find((service) => service.slug === slug);
    if (!content) notFound();
    return <FocusedServicePage content={content} locale="ar" />;
}
