"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { useState, useMemo, useEffect } from "react";
import { materials, colors, styles } from "@/data/products";
import { getAllProducts, type Product } from "@/lib/product-service";

export default function ProductsPage() {
  const t = useTranslations("products");
  const [category, setCategory] = useState("all");
  const [material, setMaterial] = useState("all");
  const [color, setColor] = useState("all");
  const [style, setStyle] = useState("all");
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllProducts().then((products) => {
      setAllProducts(products);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => {
    return allProducts.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (material !== "all" && p.material !== material) return false;
      if (color !== "all" && !p.colors.includes(color)) return false;
      if (style !== "all" && p.style !== style) return false;
      return true;
    });
  }, [allProducts, category, material, color, style]);

  const categoryLabels: Record<string, string> = {
    all: t("allCategories"),
    sunglasses: t("sunglasses"),
    optical: t("opticalFrames"),
    reading: t("readingGlasses"),
  };

  return (
    <main className="min-h-screen">
      {/* Section1: Hero — 灰底黑字 */}
      <section className="bg-[#F0F0F0] py-20 sm:py-28 relative overflow-hidden border-b-4 border-[#121212]">
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#121212 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        <div className="absolute inset-0 opacity-[0.04] watermark-text text-[12vw] leading-none flex items-center justify-center select-none">
          PRODUCTS
        </div>
        {/* 几何装饰 */}
        <div className="absolute top-8 right-8 w-12 h-12 bg-[#D02020] border-4 border-[#121212] hidden sm:block" />
        <div className="absolute bottom-8 right-20 w-8 h-8 bg-[#1040C0] border-4 border-[#121212] rounded-full hidden sm:block" />
        <div className="relative max-w-7xl mx-auto px-6">
          <h1 className="heading-bauhaus text-5xl sm:text-7xl lg:text-8xl mb-4 text-[#121212]">
            {t("title")}
          </h1>
          <p className="font-medium text-lg sm:text-xl text-[#121212]/60 max-w-xl">
            {t("subtitle")}
          </p>
        </div>
      </section>

      {/* Section2: Filters — 白底（规范节奏：灰→白） */}
      <section className="bg-white border-b-4 border-[#121212] sticky top-16 sm:top-20 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="label-bauhaus text-xs text-[#121212]/50 mr-2">
              {t("filterBy")}:
            </span>

            {/* Category tabs */}
            {(["all", "sunglasses", "optical", "reading"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-2 border-[#121212] transition-all duration-150 ${
                  category === cat
                    ? "bg-[#1040C0] text-white shadow-[4px_4px_0px_0px_#121212]"
                    : "bg-white text-[#121212] hover:bg-[#F0C020] shadow-[2px_2px_0px_0px_#121212]"
                }`}
              >
                {categoryLabels[cat]}
              </button>
            ))}

            <div className="w-px h-8 bg-[#121212]/20 mx-2 hidden sm:block" />

            {/* Material filter */}
            <select
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              className="px-3 py-2 text-xs font-bold uppercase tracking-wider border-2 border-[#121212] bg-white text-[#121212] focus:outline-none focus:bg-[#F0C020] cursor-pointer"
            >
              <option value="all">{t("allMaterials")}</option>
              {materials.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>

            {/* Color filter */}
            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="px-3 py-2 text-xs font-bold uppercase tracking-wider border-2 border-[#121212] bg-white text-[#121212] focus:outline-none focus:bg-[#F0C020] cursor-pointer"
            >
              <option value="all">{t("allColors")}</option>
              {colors.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            {/* Style filter */}
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="px-3 py-2 text-xs font-bold uppercase tracking-wider border-2 border-[#121212] bg-white text-[#121212] focus:outline-none focus:bg-[#F0C020] cursor-pointer"
            >
              <option value="all">{t("allStyles")}</option>
              {styles.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Section3: Product Grid — 灰底（规范节奏：白→灰） */}
      <section className="bg-[#F0F0F0] min-h-[50vh] py-12 sm:py-16">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block heading-bauhaus text-2xl text-[#121212]/30 animate-pulse">LOADING...</div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-lg text-[#121212]/50 font-bold">{t("noProducts")}</p>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function ProductCard({ product }: { product: Product }) {
  const t = useTranslations("products");

  const categoryColors: Record<string, string> = {
    sunglasses: "#D02020",
    optical: "#1040C0",
    reading: "#F0C020",
  };

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block bg-white card-bauhaus"
    >
      {/* Color block — 默认灰度 */}
      <div
        className="aspect-[4/3] flex items-center justify-center relative overflow-hidden bg-[#F0F0F0] group-hover:bg-[#121212] transition-colors duration-300"
      >
        {/* 产品占位圆 */}
        <div
          className="w-16 h-16 rounded-full border-4 border-[#121212] bg-[#121212]/10 group-hover:bg-white group-hover:border-white transition-colors duration-300"
        />
        {/* Category badge */}
        <div
          className="absolute top-3 left-3 px-2 py-1 text-[10px] font-black uppercase tracking-widest text-white border-2 border-[#121212]"
          style={{ backgroundColor: categoryColors[product.category] }}
        >
          {product.category}
        </div>
        {/* 几何角饰 */}
        <div
          className="absolute bottom-3 right-3 w-4 h-4 border-2 border-[#121212] group-hover:border-white transition-colors duration-300"
          style={{ backgroundColor: categoryColors[product.category] }}
        />
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-black uppercase tracking-tight text-[#121212] text-sm mb-1 group-hover:text-[#1040C0] transition-colors">
          {product.name.en}
        </h3>
        <div className="flex items-center gap-2 text-xs text-[#121212]/50 mb-3 font-medium">
          <span className="font-bold">{product.material}</span>
          <span>•</span>
          <span>{product.style}</span>
        </div>

        {/* Color dots */}
        <div className="flex items-center gap-1.5 mb-3">
          {product.colors.map((c) => (
            <div
              key={c}
              className="w-4 h-4 rounded-full border-2 border-[#121212]"
              style={{
                backgroundColor: c.toLowerCase() === "black" ? "#121212"
                  : c.toLowerCase() === "gold" ? "#D4A843"
                  : c.toLowerCase() === "silver" ? "#A0A0A0"
                  : c.toLowerCase() === "tortoise" ? "#8B6914"
                  : c.toLowerCase() === "navy" ? "#1040C0"
                  : c.toLowerCase() === "red" ? "#D02020"
                  : c.toLowerCase() === "rose gold" ? "#E8A090"
                  : c.toLowerCase() === "brown" ? "#8B4513"
                  : c.toLowerCase() === "white" ? "#F0F0F0"
                  : c.toLowerCase() === "pink" ? "#FF69B4"
                  : c.toLowerCase() === "green" ? "#228B22"
                  : c.toLowerCase() === "blue" ? "#1040C0"
                  : c.toLowerCase() === "havana" ? "#8B6914"
                  : "#CCCCCC",
              }}
              title={c}
            />
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1040C0]">
            {t("viewDetails")} →
          </span>
          <Link
            href="/contact"
            onClick={(e) => e.stopPropagation()}
            className="btn-bauhaus btn-yellow text-[10px] px-3 py-1.5 h-auto"
          >
            {t("inquiry")}
          </Link>
        </div>
      </div>
    </Link>
  );
}
