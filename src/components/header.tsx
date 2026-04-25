"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { useState } from "react";
import { useLocale } from "next-intl";

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const switchLocale = (newLocale: "en" | "es") => {
    router.replace(pathname, { locale: newLocale });
  };

  const navLinks = [
    { href: "/" as const, label: t("home") },
    { href: "/products" as const, label: t("products") },
    { href: "/oem-odm" as const, label: t("oem") },
    { href: "/about" as const, label: t("about") },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b-4 border-[#121212]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between" style={{ height: "84px" }}>
          {/* Logo — 3 geometric shapes (32px each) + brand name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-200">
              <div className="w-8 h-8 bg-[#D02020] rounded-full" />
              <div className="w-8 h-8 bg-[#1040C0]" />
              <div className="w-8 h-8 bg-[#F0C020]" />
            </div>
            <div className="hidden sm:block">
              <span
                className="font-black uppercase tracking-[-0.03em] block leading-none"
                style={{ fontSize: "16px" }}
              >
                Carpe Diem
              </span>
              <span
                className="font-bold uppercase tracking-[0.2em] text-[#6B7280] block leading-none mt-0.5"
                style={{ fontSize: "10px" }}
              >
                Optical
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-bold text-[#121212]/70 hover:text-[#121212] hover:bg-[#F0F0F0] transition-colors"
                style={{
                  padding: "8px 20px",
                  fontSize: "14px",
                  letterSpacing: "0.7px",
                  textTransform: "uppercase",
                }}
              >
                {link.label}
              </Link>
            ))}

            {/* Language switch */}
            <div className="flex items-center ml-4 border-2 border-[#121212]">
              <button
                onClick={() => switchLocale("en")}
                className={`font-bold transition-colors ${
                  locale === "en"
                    ? "bg-[#D02020] text-white"
                    : "text-[#121212] hover:bg-[#F0F0F0]"
                }`}
                style={{ padding: "6px 12px", fontSize: "12px", letterSpacing: "0.5px" }}
              >
                EN
              </button>
              <button
                onClick={() => switchLocale("es")}
                className={`font-bold transition-colors border-l-2 border-[#121212] ${
                  locale === "es"
                    ? "bg-[#1040C0] text-white"
                    : "text-[#121212] hover:bg-[#F0F0F0]"
                }`}
                style={{ padding: "6px 12px", fontSize: "12px", letterSpacing: "0.5px" }}
              >
                ES
              </button>
            </div>

            {/* CTA button */}
            <Link
              href="/contact"
              className="btn-bauhaus btn-red ml-4"
              style={{ height: "48px", fontSize: "14px", padding: "0 24px" }}
            >
              {t("contact")}
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-[#121212]"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-[3px] bg-[#121212] transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-[9px]" : ""}`} />
              <span className={`w-full h-[3px] bg-[#121212] transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`w-full h-[3px] bg-[#121212] transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-[9px]" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <nav className="md:hidden py-6 border-t-4 border-[#121212]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 font-bold uppercase"
                style={{ fontSize: "16px", letterSpacing: "0.7px" }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="btn-bauhaus btn-red mt-4 inline-block"
              style={{ height: "48px", fontSize: "14px", padding: "0 24px" }}
            >
              {t("contact")}
            </Link>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => { switchLocale("en"); setMenuOpen(false); }}
                className={`font-bold border-2 ${
                  locale === "en"
                    ? "bg-[#D02020] text-white border-[#D02020]"
                    : "border-[#121212]"
                }`}
                style={{ padding: "6px 16px", fontSize: "12px", letterSpacing: "0.5px" }}
              >
                EN
              </button>
              <button
                onClick={() => { switchLocale("es"); setMenuOpen(false); }}
                className={`font-bold border-2 ${
                  locale === "es"
                    ? "bg-[#1040C0] text-white border-[#1040C0]"
                    : "border-[#121212]"
                }`}
                style={{ padding: "6px 16px", fontSize: "12px", letterSpacing: "0.5px" }}
              >
                ES
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
