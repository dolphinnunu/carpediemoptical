import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  const milestones = locale === "es"
    ? [
        { year: "2009", text: "Fundación de Carpe Diem Optical en Wenzhou" },
        { year: "2013", text: "Primera exportación a Europa" },
        { year: "2016", text: "Certificación ISO 9001" },
        { year: "2019", text: "500+ clientes en 50 países" },
        { year: "2022", text: "Lanzamiento de línea ecológica" },
        { year: "2025", text: "Capacidad de producción ampliada" },
      ]
    : [
        { year: "2009", text: "Carpe Diem Optical founded in Wenzhou" },
        { year: "2013", text: "First export to Europe" },
        { year: "2016", text: "ISO 9001 certification" },
        { year: "2019", text: "500+ clients in 50 countries" },
        { year: "2022", text: "Eco-line launched" },
        { year: "2025", text: "Expanded production capacity" },
      ];

  const values = [
    {
      icon: "◈",
      title: locale === "es" ? "Calidad" : "Quality",
      desc: locale === "es"
        ? "Cada montura pasa por 12 puntos de control de calidad."
        : "Every frame passes through 12 quality control checkpoints.",
      color: "#D02020",
    },
    {
      icon: "◉",
      title: locale === "es" ? "Innovación" : "Innovation",
      desc: locale === "es"
        ? "I+D continuo en materiales, diseños y procesos de fabricación."
        : "Continuous R&D in materials, designs, and manufacturing processes.",
      color: "#1040C0",
    },
    {
      icon: "▲",
      title: locale === "es" ? "Confianza" : "Trust",
      desc: locale === "es"
        ? "Relaciones a largo plazo con clientes en 50+ países."
        : "Long-term relationships with clients across 50+ countries.",
      color: "#F0C020",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Section 1: Hero — 灰底黑字（规范：Hero用灰色#F0F0F0） */}
      <section className="bg-[#F0F0F0] py-20 sm:py-28 relative overflow-hidden border-b-4 border-[#121212]">
        {/* 点阵纹理背景 */}
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#121212 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        {/* 大装饰文字 */}
        <div className="absolute inset-0 opacity-[0.04] watermark-text text-[15vw] leading-none flex items-center justify-center select-none">
          ABOUT
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <h1 className="heading-bauhaus text-5xl sm:text-7xl lg:text-8xl mb-4 text-[#121212]">
            {t("title")}
          </h1>
          <p className="font-medium text-lg sm:text-xl text-[#121212]/60 max-w-2xl">
            {t("subtitle")}
          </p>
        </div>
        {/* 几何角饰 */}
        <div className="absolute top-8 right-8 w-12 h-12 bg-[#D02020] border-4 border-[#121212] rotate-45 hidden sm:block" />
        <div className="absolute bottom-8 right-20 w-8 h-8 bg-[#1040C0] border-4 border-[#121212] rounded-full hidden sm:block" />
      </section>

      {/* Section 2: Story — 白底（规范节奏：灰→白） */}
      <section className="bg-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="heading-bauhaus text-3xl sm:text-5xl mb-6 text-[#121212]">
              {locale === "es" ? "Nuestra Historia" : "Our Story"}
            </h2>
            <p className="text-[#121212]/70 leading-relaxed mb-4 font-medium">
              {locale === "es"
                ? "Carpe Diem Optical nació en 2009 en Wenzhou, la capital de las gafas de China. Con más de 15 años de experiencia, hemos crecido de un pequeño taller a un fabricante de referencia con clientes en más de 50 países."
                : "Carpe Diem Optical was born in 2009 in Wenzhou, China's eyewear capital. With over 15 years of experience, we've grown from a small workshop to a leading manufacturer serving clients in 50+ countries."}
            </p>
            <p className="text-[#121212]/70 leading-relaxed font-medium">
              {locale === "es"
                ? "Nos especializamos en gafas de sol, monturas ópticas y gafas de lectura, ofreciendo servicios OEM y ODM para marcas de todo el mundo. Nuestra fábrica combina tecnología moderna con artesanía experta."
                : "We specialize in sunglasses, optical frames, and reading glasses, offering OEM and ODM services for brands worldwide. Our factory combines modern technology with expert craftsmanship."}
            </p>
          </div>

          {/* Visual: 几何构图块 */}
          <div className="relative h-80 sm:h-96 lg:h-full min-h-[320px]">
            {/* 主色块 */}
            <div className="absolute inset-0 bg-[#121212] border-4 border-[#121212] flex items-center justify-center">
              <div className="text-center">
                <div className="heading-bauhaus text-6xl sm:text-8xl text-[#F0C020]">15+</div>
                <div className="label-bauhaus text-[#F0C020]/60 text-sm mt-2">
                  {locale === "es" ? "Años de Experiencia" : "Years of Experience"}
                </div>
              </div>
            </div>
            {/* 几何角饰 */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#D02020] border-4 border-[#121212] z-10" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#1040C0] border-4 border-[#121212] z-10" />
            {/* 装饰细条 */}
            <div className="absolute -bottom-2 left-8 w-24 h-2 bg-[#F0C020] border-2 border-[#121212] z-10" />
          </div>
        </div>
      </section>

      {/* Section 3: Values — 黄底（规范节奏：白→黄） */}
      <section className="bg-[#F0C020] py-16 sm:py-24 relative overflow-hidden border-y-4 border-[#121212]">
        {/* 点阵纹理 */}
        <div className="absolute inset-0 opacity-20 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#121212 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        />
        <div className="relative max-w-7xl mx-auto px-6">
          <h2 className="heading-bauhaus text-3xl sm:text-5xl mb-12 text-center text-[#121212]">
            {locale === "es" ? "Nuestros Valores" : "Our Values"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="bg-white border-4 border-[#121212] p-8 shadow-[6px_6px_0px_0px_#121212] hover:shadow-[8px_8px_0px_0px_#121212] hover:-translate-y-1 transition-all duration-200 relative"
              >
                {/* 几何角饰 */}
                <div
                  className="absolute -top-3 -right-3 w-6 h-6 border-4 border-[#121212]"
                  style={{ backgroundColor: v.color }}
                />
                <div
                  className="w-14 h-14 flex items-center justify-center text-2xl text-white border-4 border-[#121212] mb-4"
                  style={{ backgroundColor: v.color }}
                >
                  {v.icon}
                </div>
                <h3 className="font-black uppercase tracking-tight text-xl mb-2 text-[#121212]">
                  {v.title}
                </h3>
                <p className="text-sm text-[#121212]/70 leading-relaxed font-medium">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Timeline — 蓝底（规范节奏：黄→蓝） */}
      <section className="bg-[#1040C0] py-16 sm:py-24 relative overflow-hidden border-b-4 border-[#121212]">
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#F0F0F0 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        <div className="relative max-w-7xl mx-auto px-6">
          <h2 className="heading-bauhaus text-3xl sm:text-5xl mb-12 text-center text-white">
            {locale === "es" ? "Nuestra Trayectoria" : "Our Journey"}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {milestones.map((m, i) => (
              <div key={i} className="text-center relative">
                {/* 年份方块 */}
                <div className="bg-[#F0C020] border-4 border-[#121212] px-2 py-3 mb-3 shadow-[4px_4px_0px_0px_#121212]">
                  <div className="heading-bauhaus text-2xl sm:text-3xl text-[#121212]">{m.year}</div>
                </div>
                <p className="text-xs text-white/80 leading-relaxed font-medium">{m.text}</p>
                {/* 隔行装饰点 */}
                {i % 2 === 0 && (
                  <div className="hidden sm:block absolute -bottom-4 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#F0C020] border-2 border-[#121212] rotate-45" />
                )}
              </div>
            ))}
          </div>
        </div>
        {/* 几何装饰 */}
        <div className="absolute bottom-6 left-6 w-10 h-10 bg-[#D02020] border-4 border-[#121212] rotate-45 hidden sm:block" />
      </section>

      {/* Section 5: CTA — 黄底（规范节奏：蓝→黄CTA） */}
      <section className="bg-[#F0C020] py-16 sm:py-24 relative overflow-hidden border-b-4 border-[#121212]">
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h2 className="heading-bauhaus text-4xl sm:text-6xl mb-4 text-[#121212]">
            {locale === "es" ? "Trabajemos Juntos" : "Let's Work Together"}
          </h2>
          <p className="font-medium text-lg text-[#121212]/60 mb-8 max-w-xl mx-auto">
            {locale === "es"
              ? "Contáctenos para discutir su próximo proyecto de gafas."
              : "Contact us to discuss your next eyewear project."}
          </p>
          <Link
            href="/contact"
            className="btn-bauhaus btn-blue text-sm"
          >
            {locale === "es" ? "Contáctenos" : "Contact Us"} →
          </Link>
        </div>
        {/* 几何装饰 */}
        <div className="absolute top-6 right-6 w-16 h-16 bg-[#D02020] border-4 border-[#121212] rounded-full hidden sm:block" />
        <div className="absolute bottom-6 left-10 w-12 h-12 bg-[#1040C0] border-4 border-[#121212] hidden sm:block" />
      </section>
    </main>
  );
}
