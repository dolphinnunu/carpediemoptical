import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function OemOdmPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "oemOdm" });

  const services = [
    {
      icon: "◈",
      title: t("service1.title"),
      desc: t("service1.desc"),
      color: "#D02020",
    },
    {
      icon: "◉",
      title: t("service2.title"),
      desc: t("service2.desc"),
      color: "#1040C0",
    },
    {
      icon: "▲",
      title: t("service3.title"),
      desc: t("service3.desc"),
      color: "#F0C020",
    },
    {
      icon: "■",
      title: t("service4.title"),
      desc: t("service4.desc"),
      color: "#121212",
    },
  ];

  const capabilities = locale === "es"
    ? ["Logos personalizados", "Colores Pantone", "Materiales premium", "Lentes polarizados", "Recubrimientos UV", "Empaque personalizado", "Diseño 3D", "Control de calidad"]
    : ["Custom Logos", "Pantone Colors", "Premium Materials", "Polarized Lenses", "UV Coatings", "Custom Packaging", "3D Design", "Quality Control"];

  return (
    <main className="min-h-screen">
      {/* Section 1: Hero — 灰底黑字 */}
      <section className="bg-[#F0F0F0] py-20 sm:py-28 relative overflow-hidden border-b-4 border-[#121212]">
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#121212 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        <div className="absolute inset-0 opacity-[0.04] watermark-text text-[12vw] leading-none flex items-center justify-center select-none">
          OEM / ODM
        </div>
        {/* 几何装饰 */}
        <div className="absolute top-8 right-8 w-12 h-12 bg-[#D02020] border-4 border-[#121212] hidden sm:block" />
        <div className="absolute bottom-8 right-20 w-8 h-8 bg-[#1040C0] border-4 border-[#121212] rounded-full hidden sm:block" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="heading-bauhaus text-5xl sm:text-7xl lg:text-8xl mb-4 text-[#121212]">
              {t("title")}
            </h1>
            <p className="font-black text-xl sm:text-2xl text-[#D02020] mb-6 uppercase tracking-tight">
              {t("subtitle")}
            </p>
            <p className="text-lg text-[#121212]/60 max-w-2xl font-medium">
              {t("heroDesc")}
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Services — 白底（规范节奏：灰→白） */}
      <section className="bg-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="heading-bauhaus text-3xl sm:text-5xl mb-12 text-center text-[#121212]">
            {locale === "es" ? "Nuestros Servicios" : "Our Services"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div
                key={i}
                className="card-bauhaus relative"
              >
                {/* 几何角饰 */}
                <div
                  className="absolute -top-3 -right-3 w-6 h-6 border-4 border-[#121212]"
                  style={{ backgroundColor: service.color }}
                />
                <div
                  className="w-14 h-14 flex items-center justify-center text-2xl text-white border-4 border-[#121212] mb-4"
                  style={{ backgroundColor: service.color }}
                >
                  {service.icon}
                </div>
                <h3 className="font-black uppercase tracking-tight text-lg mb-2 text-[#121212]">
                  {service.title}
                </h3>
                <p className="text-sm text-[#121212]/70 leading-relaxed font-medium">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Capabilities — 黄底（规范节奏：白→黄） */}
      <section className="bg-[#F0C020] py-16 sm:py-24 relative overflow-hidden border-y-4 border-[#121212]">
        <div className="absolute inset-0 opacity-20 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#121212 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        />
        <div className="absolute inset-0 opacity-[0.04] watermark-text text-[10vw] leading-none flex items-center justify-center select-none">
          CAPABILITIES
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <h2 className="heading-bauhaus text-3xl sm:text-5xl mb-12 text-center text-[#121212]">
            {locale === "es" ? "Capacidades" : "Capabilities"}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {capabilities.map((cap, i) => (
              <div
                key={i}
                className="bg-white border-4 border-[#121212] p-4 text-center shadow-[4px_4px_0px_0px_#121212] hover:shadow-[6px_6px_0px_0px_#121212] hover:-translate-y-1 transition-all duration-200"
              >
                <span className="font-black uppercase tracking-wider text-xs text-[#121212]">
                  {cap}
                </span>
              </div>
            ))}
          </div>
        </div>
        {/* 几何装饰 */}
        <div className="absolute bottom-6 left-6 w-10 h-10 bg-[#D02020] border-4 border-[#121212] rotate-45 hidden sm:block" />
      </section>

      {/* Section 4: Process — 蓝底（规范节奏：黄→蓝） */}
      <section className="bg-[#1040C0] py-16 sm:py-24 relative overflow-hidden border-b-4 border-[#121212]">
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#F0F0F0 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        <div className="relative max-w-7xl mx-auto px-6">
          <h2 className="heading-bauhaus text-3xl sm:text-5xl mb-12 text-center text-white">
            {locale === "es" ? "Nuestro Proceso" : "Our Process"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: "01", title: locale === "es" ? "Consulta" : "Consultation", desc: locale === "es" ? "Discutimos sus requisitos de diseño, materiales y cantidades." : "We discuss your design, material, and quantity requirements." },
              { num: "02", title: locale === "es" ? "Diseño" : "Design", desc: locale === "es" ? "Nuestro equipo crea renders 3D y muestras para su aprobación." : "Our team creates 3D renders and samples for your approval." },
              { num: "03", title: locale === "es" ? "Producción" : "Production", desc: locale === "es" ? "Fabricación con control de calidad en cada etapa." : "Manufacturing with quality control at every stage." },
              { num: "04", title: locale === "es" ? "Entrega" : "Delivery", desc: locale === "es" ? "Empaque personalizado y envío global coordinado." : "Custom packaging and coordinated global shipping." },
            ].map((step, i) => (
              <div key={i} className="relative">
                {/* 步骤编号方块 */}
                <div className="bg-[#F0C020] border-4 border-[#121212] px-3 py-2 mb-4 inline-block shadow-[4px_4px_0px_0px_#121212]">
                  <div className="heading-bauhaus text-2xl text-[#121212]">{step.num}</div>
                </div>
                <h3 className="font-black uppercase tracking-tight text-xl mb-2 text-[#F0C020]">
                  {step.title}
                </h3>
                <p className="text-sm text-white/80 leading-relaxed font-medium">{step.desc}</p>
                {/* 分隔线 */}
                {i < 3 && (
                  <div className="hidden lg:block absolute top-4 right-[-16px] w-8 h-0.5 bg-[#F0C020]/30" />
                )}
              </div>
            ))}
          </div>
        </div>
        {/* 几何装饰 */}
        <div className="absolute top-6 right-6 w-8 h-8 bg-[#F0C020] border-4 border-[#121212] hidden sm:block" />
      </section>

      {/* Section 5: CTA — 红底（规范节奏：蓝→红） */}
      <section className="bg-[#D02020] py-16 sm:py-24 relative overflow-hidden border-b-4 border-[#121212]">
        <div className="absolute inset-0 opacity-[0.04] watermark-text text-[12vw] leading-none flex items-center justify-center select-none">
          START NOW
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h2 className="heading-bauhaus text-4xl sm:text-6xl mb-4 text-white">
            {locale === "es" ? "¿Listo para Empezar?" : "Ready to Start?"}
          </h2>
          <p className="font-medium text-lg text-white/60 mb-8 max-w-xl mx-auto">
            {locale === "es"
              ? "Cuéntenos su proyecto y le proporcionaremos una cotización en 24 horas."
              : "Tell us about your project and we'll provide a quote within 24 hours."}
          </p>
          <Link
            href="/contact"
            className="btn-bauhaus btn-yellow text-sm"
          >
            {locale === "es" ? "Contáctenos" : "Contact Us"} →
          </Link>
        </div>
        {/* 几何装饰 */}
        <div className="absolute bottom-6 left-6 w-12 h-12 bg-[#121212] border-4 border-[#121212] hidden sm:block" />
        <div className="absolute top-6 right-10 w-8 h-8 bg-[#F0C020] border-4 border-[#121212] rounded-full hidden sm:block" />
      </section>
    </main>
  );
}
