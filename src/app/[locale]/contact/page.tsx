"use client";

import { useTranslations, useLocale } from "next-intl";
import { useState } from "react";

export default function ContactPage() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen">
      {/* Section 1: Hero — 灰底黑字 */}
      <section className="bg-[#F0F0F0] py-20 sm:py-28 relative overflow-hidden border-b-4 border-[#121212]">
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#121212 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        <div className="absolute inset-0 opacity-[0.04] watermark-text text-[15vw] leading-none flex items-center justify-center select-none">
          CONTACT
        </div>
        {/* 几何装饰 */}
        <div className="absolute top-8 right-8 w-12 h-12 bg-[#D02020] border-4 border-[#121212] hidden sm:block" />
        <div className="absolute bottom-8 right-20 w-8 h-8 bg-[#1040C0] border-4 border-[#121212] rounded-full hidden sm:block" />
        <div className="relative max-w-7xl mx-auto px-6">
          <h1 className="heading-bauhaus text-5xl sm:text-7xl lg:text-8xl mb-4 text-[#121212]">
            {t("title")}
          </h1>
          <p className="font-medium text-lg sm:text-xl text-[#121212]/60 max-w-2xl">
            {t("subtitle")}
          </p>
        </div>
      </section>

      {/* Section 2: Form + Info — 白底（规范节奏：灰→白） */}
      <section className="bg-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="border-4 border-[#121212] bg-[#F0C020]/20 p-12 text-center shadow-[6px_6px_0px_0px_#121212] relative">
                {/* 几何角饰 */}
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#D02020] border-4 border-[#121212] rotate-45" />
                <div className="text-5xl mb-4 text-[#D02020] font-black">✓</div>
                <h2 className="heading-bauhaus text-3xl mb-2 text-[#121212]">
                  {locale === "es" ? "¡Mensaje Enviado!" : "Message Sent!"}
                </h2>
                <p className="text-[#121212]/60 font-medium">
                  {locale === "es"
                    ? "Nos pondremos en contacto con usted en 24 horas."
                    : "We'll get back to you within 24 hours."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="label-bauhaus text-xs text-[#121212]/50 block mb-2">
                      {t("form.name")} *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border-2 border-[#121212] bg-white text-[#121212] font-medium focus:outline-none focus:bg-[#F0C020]/10 focus:shadow-[4px_4px_0px_0px_#121212] transition-all"
                      placeholder={locale === "es" ? "Nombre de la empresa" : "Company name"}
                    />
                  </div>
                  <div>
                    <label className="label-bauhaus text-xs text-[#121212]/50 block mb-2">
                      {t("form.email")} *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border-2 border-[#121212] bg-white text-[#121212] font-medium focus:outline-none focus:bg-[#F0C020]/10 focus:shadow-[4px_4px_0px_0px_#121212] transition-all"
                      placeholder="email@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="label-bauhaus text-xs text-[#121212]/50 block mb-2">
                      {t("form.phone")}
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border-2 border-[#121212] bg-white text-[#121212] font-medium focus:outline-none focus:bg-[#F0C020]/10 focus:shadow-[4px_4px_0px_0px_#121212] transition-all"
                      placeholder="+1 234 567 890"
                    />
                  </div>
                  <div>
                    <label className="label-bauhaus text-xs text-[#121212]/50 block mb-2">
                      {t("form.country")} *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border-2 border-[#121212] bg-white text-[#121212] font-medium focus:outline-none focus:bg-[#F0C020]/10 focus:shadow-[4px_4px_0px_0px_#121212] transition-all"
                      placeholder={locale === "es" ? "País" : "Country"}
                    />
                  </div>
                </div>

                <div>
                  <label className="label-bauhaus text-xs text-[#121212]/50 block mb-2">
                    {t("form.interest")} *
                  </label>
                  <select
                    required
                    className="w-full px-4 py-3 border-2 border-[#121212] bg-white text-[#121212] font-medium focus:outline-none focus:bg-[#F0C020]/10 transition-all cursor-pointer"
                  >
                    <option value="">{locale === "es" ? "Seleccionar..." : "Select..."}</option>
                    <option value="sunglasses">{locale === "es" ? "Gafas de Sol" : "Sunglasses"}</option>
                    <option value="optical">{locale === "es" ? "Monturas Ópticas" : "Optical Frames"}</option>
                    <option value="reading">{locale === "es" ? "Gafas de Lectura" : "Reading Glasses"}</option>
                    <option value="oem">{locale === "es" ? "Servicio OEM/ODM" : "OEM/ODM Service"}</option>
                    <option value="other">{locale === "es" ? "Otro" : "Other"}</option>
                  </select>
                </div>

                <div>
                  <label className="label-bauhaus text-xs text-[#121212]/50 block mb-2">
                    {t("form.message")} *
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-[#121212] bg-white text-[#121212] font-medium focus:outline-none focus:bg-[#F0C020]/10 focus:shadow-[4px_4px_0px_0px_#121212] transition-all resize-none"
                    placeholder={locale === "es" ? "Cuéntenos sobre su proyecto..." : "Tell us about your project..."}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-bauhaus btn-red text-sm"
                >
                  {t("form.submit")} →
                </button>
              </form>
            )}
          </div>

          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            {[
              {
                label: t("info.email"),
                content: <a href="mailto:info@carpediemoptical.com" className="font-bold text-[#121212] hover:text-[#D02020] transition-colors">{locale === "es" ? "info@carpediemoptical.com" : "info@carpediemoptical.com"}</a>,
                accent: "#1040C0",
              },
              {
                label: t("info.phone"),
                content: <a href="tel:+8657788889999" className="font-bold text-[#121212] hover:text-[#D02020] transition-colors">+86 577 8888 9999</a>,
                accent: "#D02020",
              },
              {
                label: t("info.address"),
                content: <span className="text-sm text-[#121212]/70 font-medium leading-relaxed">{locale === "es" ? "No. 88 Ouhai Road, Distrito Ouhai, Wenzhou, Zhejiang, China 325000" : "No. 88 Ouhai Road, Ouhai District, Wenzhou, Zhejiang, China 325000"}</span>,
                accent: "#F0C020",
              },
            ].map((item, i) => (
              <div key={i} className="border-4 border-[#121212] p-6 shadow-[6px_6px_0px_0px_#121212] relative">
                {/* 几何角饰 */}
                <div className="absolute -top-2 -right-2 w-4 h-4 border-4 border-[#121212]" style={{ backgroundColor: item.accent }} />
                <h3 className="font-black uppercase tracking-wider text-xs mb-3" style={{ color: item.accent }}>
                  {item.label}
                </h3>
                {item.content}
              </div>
            ))}

            {/* Business Hours — 黄底突出 */}
            <div className="border-4 border-[#121212] p-6 shadow-[6px_6px_0px_0px_#121212] bg-[#F0C020] relative">
              <div className="absolute -top-2 -left-2 w-4 h-4 bg-[#121212] border-4 border-[#121212]" />
              <h3 className="font-black uppercase tracking-wider text-xs mb-2 text-[#121212]">
                {locale === "es" ? "Horario de Atención" : "Business Hours"}
              </h3>
              <p className="text-sm text-[#121212]/80 font-bold">
                {locale === "es"
                  ? "Lunes - Viernes: 8:30 - 18:00 (GMT+8)"
                  : "Monday - Friday: 8:30 AM - 6:00 PM (GMT+8)"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Factory Location — 蓝底（规范节奏：白→蓝） */}
      <section className="bg-[#1040C0] py-16 sm:py-24 relative overflow-hidden border-y-4 border-[#121212]">
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#F0F0F0 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        <div className="absolute inset-0 opacity-[0.04] watermark-text text-[12vw] leading-none flex items-center justify-center select-none">
          WENZHOU
        </div>
        {/* 几何装饰 */}
        <div className="absolute top-6 left-6 w-10 h-10 bg-[#F0C020] border-4 border-[#121212] rotate-45 hidden sm:block" />
        <div className="absolute bottom-6 right-6 w-8 h-8 bg-[#D02020] border-4 border-[#121212] rounded-full hidden sm:block" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <div className="label-bauhaus text-[#F0C020]/60 text-xs mb-4 tracking-widest uppercase">
            {locale === "es" ? "Ubicación de la Fábrica" : "Factory Location"}
          </div>
          <h2 className="heading-bauhaus text-4xl sm:text-6xl text-white mb-4">
            Wenzhou, China
          </h2>
          <p className="font-medium text-lg text-white/50">
            {locale === "es"
              ? "La Capital de las Gafas de China"
              : "China's Eyewear Capital"}
          </p>
        </div>
      </section>
    </main>
  );
}
