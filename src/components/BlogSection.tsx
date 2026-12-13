import Link from "next/link";

interface BlogSectionProps {
    badge?: string;
    title?: string;
    description?: string;
    linkText?: string;
    locale?: "en" | "ar";
}

export default function BlogSection({
    badge,
    title = "Insights & Resources",
    description,
    linkText,
    locale = "en"
}: BlogSectionProps = {}) {
    const isArabic = locale === "ar";
    const resolvedLinkText = linkText || (isArabic ? "تصفح المدونة" : "Read Journal");
    const blogsHref = isArabic ? "/ar/blogs" : "/blogs";

    const posts = isArabic
        ? [
            {
                category: "الأمن السيبراني",
                title: "آفاق المرونة السيبرانية الحديثة في العصر الرقمي",
                alt: "الأمن السيبراني في العصر الحديث",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8iCeTLqlejqKHgRe322p0IRiS9EcdlNJ_YxwfrF3qWmJ9YDhIGq-E_WtYKgAbdFu-EvSvP6BxcPNHbKfCU4o68CANTK_PzmijF2--P9LG_3E-X-YciqNo-BKmUk0NGmj5Fy60Gkf8uYyhyqG7mvQWHxQpNiB99STjdJk8ZU30OWvM8pBFGyaq8q2kmhH32Luta3VQ8MsYJ4vfqcUDKdFakLGNwNmy46hqWqX2sghSIw96oy_GfvzVgrsnNNOONzxOcCGeJBnpUjs"
            },
            {
                category: "الاستراتيجية",
                title: "دمج الذكاء الاصطناعي التوليدي في سير عمل المؤسسات",
                alt: "الذكاء الاصطناعي وتعلم الآلة",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAPSxm5b2bPUkicbZU6d5w12UK_u0Lz3D5QAibXlkJ970UjDrdkSh-C-9f16WWMX_06-q0R-rxECVQ0t_Ah8fkWj_gt9sI_IBqlBRUapBQrGu9ZxuSwvNBtr3DxXpqVYb4r0iUgldsEO5RmWU6SrmVORtGQw70kcYNsx_ZKvMihhpB18S5Rd4LedyTnLu31sDg4VSJvLuhB4086q7PiPgBAEkFZDVqVwCSSNk4cmb0bLcVcppXEvGM3nMGoXGYoaYe3w3Tzh6rvV0"
            },
            {
                category: "الهندسة الرقمية",
                title: "ما وراء البكسل: مستقبل تجارب المستخدم التفاعلية",
                alt: "تطور تصميم تجربة المستخدم",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLjD7tIWafjxgCWfY_L8SYWK8RZNtwof3V8vVrmoCa8cCPeEq30NOvCa8Toj489ktuRLLQH_zw2o5KwOIpYXjHEMPT4YvcebsEZ0LOW17yeDOALmIsdlRdYSmgHFYk6wH36wYe4gQImy9TzRPcVHCXfteBStxW_Kxk7keKzUcB4TsHG5u5tyLZ4UGRozCe1i7pFqwC5joJPHMHK3n38qm8YyayYm36X7DON6nDkP6-DIWCd7VVnMDJp3BdgB6tUPM8jKHqK_S6bEs"
            }
        ]
        : [
            {
                category: "SECURITY",
                title: "The New Frontier of Cyber Resilience in 2024",
                alt: "Cybersecurity in the Modern Era",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8iCeTLqlejqKHgRe322p0IRiS9EcdlNJ_YxwfrF3qWmJ9YDhIGq-E_WtYKgAbdFu-EvSvP6BxcPNHbKfCU4o68CANTK_PzmijF2--P9LG_3E-X-YciqNo-BKmUk0NGmj5Fy60Gkf8uYyhyqG7mvQWHxQpNiB99STjdJk8ZU30OWvM8pBFGyaq8q2kmhH32Luta3VQ8MsYJ4vfqcUDKdFakLGNwNmy46hqWqX2sghSIw96oy_GfvzVgrsnNNOONzxOcCGeJBnpUjs"
            },
            {
                category: "STRATEGY",
                title: "Integrating Generative AI into Enterprise Workflows",
                alt: "AI and Machine Learning",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAPSxm5b2bPUkicbZU6d5w12UK_u0Lz3D5QAibXlkJ970UjDrdkSh-C-9f16WWMX_06-q0R-rxECVQ0t_Ah8fkWj_gt9sI_IBqlBRUapBQrGu9ZxuSwvNBtr3DxXpqVYb4r0iUgldsEO5RmWU6SrmVORtGQw70kcYNsx_ZKvMihhpB18S5Rd4LedyTnLu31sDg4VSJvLuhB4086q7PiPgBAEkFZDVqVwCSSNk4cmb0bLcVcppXEvGM3nMGoXGYoaYe3w3Tzh6rvV0"
            },
            {
                category: "ENGINEERING",
                title: "Beyond Pixels: The Future of Spatial User Experiences",
                alt: "The Evolution of UX Design",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLjD7tIWafjxgCWfY_L8SYWK8RZNtwof3V8vVrmoCa8cCPeEq30NOvCa8Toj489ktuRLLQH_zw2o5KwOIpYXjHEMPT4YvcebsEZ0LOW17yeDOALmIsdlRdYSmgHFYk6wH36wYe4gQImy9TzRPcVHCXfteBStxW_Kxk7keKzUcB4TsHG5u5tyLZ4UGRozCe1i7pFqwC5joJPHMHK3n38qm8YyayYm36X7DON6nDkP6-DIWCd7VVnMDJp3BdgB6tUPM8jKHqK_S6bEs"
            }
        ];

    return (
        <section className="py-section-padding-mobile sm:py-section-padding-mobile sm:py-section-padding">
            <div className="max-w-container-max mx-auto px-margin-mobile sm:px-margin-desktop">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        {badge && (
                            <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-surface-variant text-on-surface-variant font-label-md border border-line-subtle">
                                {badge}
                            </span>
                        )}
                        <h2 className="font-display-lg text-headline-lg-mobile sm:text-headline-lg text-on-surface">{title}</h2>
                        {description && (
                            <p className="font-body-lg text-on-surface-variant max-w-3xl mt-6">{description}</p>
                        )}
                    </div>
                    <Link className="hidden md:flex font-label-md text-primary items-center gap-2 hover:text-on-surface transition-colors"
                        href={blogsHref}>{resolvedLinkText} <span className="material-symbols-outlined text-sm rtl:rotate-180">arrow_forward</span></Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {posts.map((post, idx) => (
                        <Link key={idx} href={blogsHref} className="group cursor-pointer block">
                            <div className="relative aspect-video w-full rounded-3xl overflow-hidden glass-panel mb-6 p-2">
                                <img src={post.image}
                                    alt={post.alt}
                                    className="object-cover w-full h-full rounded-2xl transition-transform duration-700 group-hover:scale-105" />
                            </div>
                            <p className="font-label-md text-primary mb-2">{post.category}</p>
                            <h3 className="font-headline-md text-xl text-on-surface group-hover:text-gradient-indigo transition-all">
                                {post.title}
                            </h3>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
