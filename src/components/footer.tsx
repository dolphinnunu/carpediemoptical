"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export default function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="bg-[#121212] text-white border-t-8 border-[#121212]">
      {/* Three-color gradient top line */}
      <div className="flex h-2">
        <div className="flex-1 bg-[#D02020]" />
        <div className="flex-1 bg-[#1040C0]" />
        <div className="flex-1 bg-[#F0C020]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand — geometric logo */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 bg-[#D02020] rounded-full" />
                <div className="w-4 h-4 bg-[#1040C0]" />
                <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-b-[14px] border-l-transparent border-r-transparent border-b-[#F0C020]" />
              </div>
              <span className="font-black uppercase tracking-[-0.03em]" style={{ fontSize: "14px" }}>
                Carpe Diem
              </span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              {t("description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-white/30 mb-6"
              style={{
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              {t("quickLinks")}
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/products" as const, label: nav("products") },
                { href: "/oem-odm" as const, label: nav("oem") },
                { href: "/about" as const, label: nav("about") },
                { href: "/contact" as const, label: nav("contact") },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white hover:pl-2 transition-all duration-200 inline-block"
                    style={{ borderLeft: "2px solid transparent" }}
                  >
                    <span className="hover:border-l-[#F0C020]">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white/30 mb-6"
              style={{
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              {t("contact")}
            </h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li>
                <a href="mailto:info@carpediemoptical.com" className="hover:text-white transition-colors">
                  info@carpediemoptical.com
                </a>
              </li>
              <li>+86-577-XXXX-XXXX</li>
              <li>Wenzhou, Zhejiang, China</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4
              className="text-white/30 mb-6"
              style={{
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              {t("legal")}
            </h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li className="hover:text-white cursor-pointer transition-colors">{t("privacy")}</li>
              <li className="hover:text-white cursor-pointer transition-colors">{t("terms")}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "2px solid rgba(255,255,255,0.1)" }}
        >
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Carpe Diem Optical. {t("rights")}
          </p>
          {/* Three geometric shapes — brand signature */}
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 bg-[#D02020] rounded-full" />
            <div className="w-4 h-4 bg-[#1040C0]" />
            <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-l-transparent border-r-transparent border-b-[#F0C020]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
