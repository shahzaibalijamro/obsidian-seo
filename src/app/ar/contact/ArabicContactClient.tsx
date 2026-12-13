"use client";

import { useState } from "react";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import HeroSection from "@/components/HeroSection";

const arContactFaqs = [
  {
    question: "كم تبلغ تكلفة العمل مع نوى الرقمية؟",
    answer:
      "تعتمد أسعارنا على نطاق العمل ومزيج الخدمات ومستوى الموارد المطلوبة. تبدأ معظم مشاريع الشركات المتوسطة من 185,000 ريال سعودي. يسعدنا مراجعة متطلباتك وتقديم عرض سعر واضح ومفصل. إذا كنت تبحث عن أفضل وكالة تسويق رقمي في السعودية تتسم بالشفافية في التسعير، فستحصل منا دائماً على إجابة واضحة ومباشرة.",
  },
  {
    question: "هل تقدمون دعماً مستمراً بعد إطلاق المشروع؟",
    answer:
      "نعم، يمكننا توفير دعم مستمر بعد الإطلاق بناءً على احتياجاتك. ويشمل ذلك تحسين الأداء، وتحسين محركات البحث، والدعم التسويقي، والتطوير التقني، وصيانة البرمجيات، وغيرها من الخدمات اللازمة لدعم النمو على المدى الطويل.",
  },
  {
    question: "كيف تتابعون الأداء وتقدمون التقارير؟",
    answer:
      "نتفق على الأهداف الرئيسية ومؤشرات النجاح منذ بداية كل مشروع، ثم نتابع الأداء بناءً عليها. تركز تقاريرنا على النتائج التجارية الملموسة بدلاً من الأرقام الشكلية، لتتمكن من رؤية ما يحقق نتائج فعلية وما يحتاج إلى تحسين بوضوح.",
  },
  {
    question: "كم يستغرق إتمام المشروع عادةً؟",
    answer:
      "تعتمد الجداول الزمنية للمشاريع على النطاق والتعقيد والخدمات المشمولة. فقد يختلف الإطار الزمني لحملة تسويقية مركزة عن مشروع تطوير موقع أو تطبيق أو نظام برمجي مخصص. وخلال مرحلة التخطيط الاستراتيجي، نحدد المراحل المتوقعة وجدول التسليم بدقة.",
  },
  {
    question: "من يمتلك العمل والأكواد والأصول الإبداعية بعد التسليم؟",
    answer:
      "يتم الاتفاق على حقوق الملكية والاستخدام كجزء من نطاق المشروع والعقد. نحرص على توضيح هذه الشروط قبل بدء العمل حتى لا يكون هناك أي لبس بشأن ملكية موقعك أو برمجياتك أو أصولك الإبداعية وكافة المخرجات بعد التسليم.",
  },
  {
    question: "من سيتولى العمل على حسابي بشكل يومي؟",
    answer:
      "يدير مشروعك فريق من المتخصصين ذوي الخبرة طوال فترة التنفيذ. ويعتمد الفريق المشارك على الخدمات والخبرات التي يتطلبها مشروعك، مع هيكلة العمل بما يخدم أهدافك وأولوياتك المحددة.",
  },
  {
    question: "هل يمكنكم العمل جنباً إلى جنب مع فريق التسويق أو التطوير لدينا؟",
    answer:
      "نعم، يمكننا العمل بالتكامل مع فريق التسويق أو التطوير أو التقنية الداخلي لديكم. نهجنا مصمم لتعزيز قدراتكم الحالية متى ما دعت الحاجة، سواء كنتم بحاجة إلى خبرة متخصصة أو طاقة تنفيذية إضافية أو دعم في مشروع محدد.",
  },
  {
    question: "كيف تتعاملون مع خصوصية البيانات وأمن المعلومات؟",
    answer:
      "نتعامل مع خصوصية البيانات وأمن المعلومات كجزء أساسي من كل مشروع. وتعتمد المتطلبات والضوابط المحددة على طبيعة المشروع والأنظمة المستخدمة ونوع البيانات التي يتم التعامل معها، وتُناقش هذه الجوانب خلال مرحلة تخطيط المشروع.",
  },
];

export default function ArabicContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    timeline: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          service: formData.service,
          message: `[Phone: ${formData.phone || "N/A"}] [Budget: ${formData.budget || "N/A"}] [Timeline: ${formData.timeline || "N/A"}]\n\n${formData.message}`,
        }),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          service: "",
          budget: "",
          timeline: "",
          message: "",
        });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("idle");
        alert(
          "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى أو مراسلتنا مباشرة على contact@nawadigital.me"
        );
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("idle");
      alert("حدث خطأ أثناء الإرسال. يرجى التواصل معنا على contact@nawadigital.me");
    }
  };

  return (
    <main>
      {/* 1. Hero / Get in Touch Section */}
      <HeroSection
        badgeText="تواصل معنا"
        title={
          <>
            ابدأ <br className="hidden md:block" />
            <span className="text-gradient-indigo">تحليل نموك الرقمي</span>
          </>
        }
        description="عزز ميزتك التنافسية. اطلب مراجعة مبدئية شاملة لبنيتك وحضورك الرقمي وناقش مشاريعك القادمة مع خبرائنا."
        buttons={[]}
      />

      {/* 2 & 3. Contact Grid */}
      <section
        id="contact-form"
        className="w-full px-margin-mobile md:px-margin-desktop mt-16 py-12 pb-section-padding-mobile sm:pb-section-padding bg-mesh section-curve-top section-curve-bottom"
      >
        <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 md:p-12 h-full">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-8">
                استفسار مباشر
              </h2>

              {status === "success" ? (
                <div className="p-6 bg-primary/10 border border-primary/20 rounded-xl text-center">
                  <span className="material-symbols-outlined text-primary text-4xl mb-4">
                    check_circle
                  </span>
                  <h3 className="font-headline-md text-xl text-on-surface mb-2">
                    تم استلام طلبك
                  </h3>
                  <p className="font-body-md text-on-surface-variant">
                    شكراً لتواصلك معنا. سيتواصل معك أحد كبار خبرائنا ومستشارينا في أقرب وقت.
                  </p>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        className="block font-label-md text-on-surface-variant mb-2 ms-2"
                        htmlFor="name"
                      >
                        الاسم الكامل *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="form-input-Nawa w-full text-body-md"
                        placeholder="محمد العتيبي"
                        required
                      />
                    </div>
                    <div>
                      <label
                        className="block font-label-md text-on-surface-variant mb-2 ms-2"
                        htmlFor="email"
                      >
                        البريد الإلكتروني للعمل *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        dir="ltr"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-input-Nawa w-full text-body-md text-start"
                        placeholder="name@company.sa"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        className="block font-label-md text-on-surface-variant mb-2 ms-2"
                        htmlFor="phone"
                      >
                        رقم الجوال
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        dir="ltr"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-input-Nawa w-full text-body-md text-start"
                        placeholder="+966 50 000 0000"
                      />
                    </div>
                    <div>
                      <label
                        className="block font-label-md text-on-surface-variant mb-2 ms-2"
                        htmlFor="company"
                      >
                        اسم الشركة / المؤسسة
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="form-input-Nawa w-full text-body-md"
                        placeholder="شركة الأفق الرقمية"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        className="block font-label-md text-on-surface-variant mb-2 ms-2"
                        htmlFor="service"
                      >
                        الاهتمام الرئيسي / الخدمة *
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="form-input-Nawa w-full text-body-md appearance-none bg-surface-variant/20"
                        required
                      >
                        <option value="" disabled>
                          اختر الخدمة المطلوبة...
                        </option>
                        <option value="Search Engine Optimization (SEO)">
                          تحسين محركات البحث (SEO)
                        </option>
                        <option value="Search Engine Marketing (SEM)">
                          إعلانات محركات البحث (SEM)
                        </option>
                        <option value="Social Media Marketing">
                          التسويق عبر وسائل التواصل
                        </option>
                        <option value="Social Media Management">
                          إدارة منصات التواصل
                        </option>
                        <option value="Content Marketing">التسويق بالمحتوى</option>
                        <option value="Content Writing">كتابة وصناعة المحتوى</option>
                        <option value="Email Marketing">التسويق بالبريد الإلكتروني</option>
                        <option value="Influencer Marketing">التسويق عبر المؤثرين</option>
                        <option value="Online Reputation Management">
                          إدارة السمعة الرقمية
                        </option>
                        <option value="Conversion Rate Optimization (CRO)">
                          تحسين معدل التحويل (CRO)
                        </option>
                        <option value="AI Integration">دمج حلول الذكاء الاصطناعي</option>
                        <option value="AI Agents & Chatbots">
                          وكلاء الذكاء الاصطناعي وروبوتات الدردشة
                        </option>
                        <option value="Business Automation">أتمتة العمليات التجارية</option>
                        <option value="Custom AI Solutions">
                          حلول الذكاء الاصطناعي المخصصة
                        </option>
                        <option value="Web Development">تطوير وتصميم المواقع</option>
                        <option value="WordPress Development">تطوير مواقع ووردبريس</option>
                        <option value="Software Development">تطوير البرمجيات والأنظمة</option>
                        <option value="App Development">تطوير تطبيقات الجوال</option>
                        <option value="Shopify / E-commerce Development">
                          تطوير متاجر شوبيفاي والتجارة الإلكترونية
                        </option>
                      </select>
                    </div>
                    <div>
                      <label
                        className="block font-label-md text-on-surface-variant mb-2 ms-2"
                        htmlFor="budget"
                      >
                        الميزانية المتوقعة للمشروع
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="form-input-Nawa w-full text-body-md appearance-none bg-surface-variant/20"
                      >
                        <option value="" disabled>
                          اختر نطاق الميزانية...
                        </option>
                        <option value="185k-375k-sar">185,000 - 375,000 ريال سعودي</option>
                        <option value="375k-935k-sar">375,000 - 935,000 ريال سعودي</option>
                        <option value="935k+-sar">أكثر من 935,000 ريال سعودي</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      className="block font-label-md text-on-surface-variant mb-2 ms-2"
                      htmlFor="timeline"
                    >
                      الجدول الزمني المتوقع
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="form-input-Nawa w-full text-body-md appearance-none bg-surface-variant/20"
                    >
                      <option value="" disabled>
                        اختر الجدول الزمني...
                      </option>
                      <option value="immediate">فوري</option>
                      <option value="1-3-months">1 - 3 أشهر</option>
                      <option value="3-6-months">3 - 6 أشهر</option>
                      <option value="planning">في مرحلة التخطيط</option>
                    </select>
                  </div>
                  <div>
                    <label
                      className="block font-label-md text-on-surface-variant mb-2 ms-2"
                      htmlFor="message"
                    >
                      تفاصيل المشروع
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="form-input-Nawa w-full text-body-md resize-none"
                      placeholder="أخبرنا عن أهدافك والنتائج المتوقعة..."
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full bg-inverse-primary hover:bg-accent text-on-primary font-label-md text-label-md py-4 rounded-xl transition-all duration-300 shadow-[var(--glow-primary-md)] hover:shadow-[var(--glow-primary-lg)] border border-accent/30 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 cursor-pointer"
                  >
                    {status === "submitting" ? (
                      <>
                        <span className="material-symbols-outlined animate-spin">
                          progress_activity
                        </span>
                        جاري إرسال الطلب...
                      </>
                    ) : (
                      "إرسال الطلب"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-5 flex flex-col gap-gutter">
            {/* Contact Details Card */}
            <div className="glass-panel p-8 md:p-12 flex-grow">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-8">
                التواصل المباشر
              </h3>
              <div className="space-y-8">
                {/* Direct Channels */}
                <div className="space-y-6">
                  <a
                    href="mailto:contact@nawadigital.me"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors shrink-0">
                      <span
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        mail
                      </span>
                    </div>
                    <div>
                      <p className="font-label-md text-label-md text-on-surface-variant mb-1">
                        البريد الإلكتروني
                      </p>
                      <p
                        dir="ltr"
                        className="font-body-lg text-body-lg text-on-surface group-hover:text-primary transition-colors break-all text-start"
                      >
                        contact@nawadigital.me
                      </p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors shrink-0">
                      <span
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        schedule
                      </span>
                    </div>
                    <div>
                      <p className="font-label-md text-label-md text-on-surface-variant mb-1">
                        ساعات العمل
                      </p>
                      <p className="font-body-lg text-body-lg text-on-surface">
                        الأحد – الخميس (9:00 صباحاً – 6:00 مساءً بتوقيت السعودية)
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors shrink-0">
                      <span
                        className="material-symbols-outlined"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        timer
                      </span>
                    </div>
                    <div>
                      <p className="font-label-md text-label-md text-on-surface-variant mb-1">
                        مدة الاستجابة
                      </p>
                      <p className="font-body-lg text-body-lg text-on-surface">
                        أقل من 24 ساعة
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Contact Us Section */}
      <section
        className="py-[calc(var(--spacing-section-padding-mobile)+40px)] sm:py-[calc(var(--spacing-section-padding)+40px)] -top-10 relative -z-1 bg-mesh"
        id="why-contact-us"
      >
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-label-md border border-primary/20 backdrop-blur-sm">
              كن شريكنا
            </span>
            <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6">
              لماذا تتواصل معنا؟
            </h2>
            <p className="font-body-lg text-on-surface-variant max-w-3xl mx-auto">
              نجمع بين الإتقان التقني العميق والنهج المتمحور حول العميل لتقديم سلطة رقمية
              راسخة لأكثر العلامات التجارية طموحاً.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel glass-panel-hover p-8 flex flex-col h-full border border-primary/20 bg-primary/5">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary border border-primary/20">
                <span className="material-symbols-outlined text-2xl">architecture</span>
              </div>
              <h3 className="font-headline-md text-xl text-on-surface mb-4">
                استشارة متخصصة
              </h3>
              <p className="font-body-md text-on-surface-variant">
                تعاون مع كبار خبرائنا ومستشارينا لتحليل تحدياتك الرقمية واكتشاف مسارات النمو
                الكامنة.
              </p>
            </div>
            <div className="glass-panel glass-panel-hover p-8 flex flex-col h-full border border-primary/20 bg-primary/5">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary border border-primary/20">
                <span className="material-symbols-outlined text-2xl">
                  settings_suggest
                </span>
              </div>
              <h3 className="font-headline-md text-xl text-on-surface mb-4">
                حلول مخصصة
              </h3>
              <p className="font-body-md text-on-surface-variant">
                احصل على توصيات تقنية واستراتيجية مصممة خصيصاً لتناسب موقعك التنافسي في السوق.
              </p>
            </div>
            <div className="glass-panel glass-panel-hover p-8 flex flex-col h-full border border-primary/20 bg-primary/5">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 text-primary border border-primary/20">
                <span className="material-symbols-outlined text-2xl">support_agent</span>
              </div>
              <h3 className="font-headline-md text-xl text-on-surface mb-4">
                دعم متكامل ومستمر
              </h3>
              <p className="font-body-md text-on-surface-variant">
                اختبر التزاماً راسخاً بدءاً من الاستفسار الأولي ومروراً بالإطلاق وحتى التحسين
                المستمر.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ Section */}
      <div className="-top-20 relative">
        <FAQSection
          title="الأسئلة الشائعة"
          description="الأسئلة الأكثر شيوعاً حول العمل معنا، وكيفية هيكلة المشاريع، وما يمكن توقعه خلال مراحل التنفيذ."
          faqs={arContactFaqs}
        />
      </div>

      {/* 7. Final CTA Section */}
      <div>
        <CTASection
          title="هل أنت مستعد لتنمية أعمالك في المملكة العربية السعودية؟"
          description="تبدأ معظم شراكاتنا الجديدة بمحادثة صريحة ومباشرة. أخبرنا بما تسعى لتحقيقه وسنخبرك بكل صدق وشفافية كيف يمكننا مساعدتك."
          buttonText="احجز جلسة استراتيجية مجانية"
          buttonHref="#contact-form"
        />
      </div>
    </main>
  );
}
