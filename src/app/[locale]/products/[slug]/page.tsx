import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { getAllProducts, getProductBySlug, getAllSlugs } from "@/lib/product-service";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name.en} | Carpe Diem Optical`,
    description: `${product.name.en} — ${product.material} ${product.style} frame. Available in ${product.colors.join(", ")}.`,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "products" });

  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const allProducts = await getAllProducts();

  const categoryLabels: Record<string, string> = {
    sunglasses: t("sunglasses"),
    optical: t("opticalFrames"),
    reading: t("readingGlasses"),
  };

  const categoryColors: Record<string, string> = {
    sunglasses: "#D02020",
    optical: "#1040C0",
    reading: "#F0C020",
  };

  return (
    <main className="min-h-screen">
      {/* Breadcrumb — 白底 */}
      <div className="bg-white border-b-4 border-[#121212]">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <Link href="/" className="text-[#121212]/50 hover:text-[#1040C0] transition-colors">
            {locale === "es" ? "Inicio" : "Home"}
          </Link>
          <span className="text-[#121212]/30">/</span>
          <Link href="/products" className="text-[#121212]/50 hover:text-[#1040C0] transition-colors">
            {t("title")}
          </Link>
          <span className="text-[#121212]/30">/</span>
          <span className="text-[#121212]">{product.name.en}</span>
        </div>
      </div>

      {/* Section1: Product Hero — 黑底白字（规范：Hero用#121212） */}
      <section className="bg-[#121212] text-white py-16 sm:py-24 relative overflow-hidden border-b-4 border-[#121212]">
        {/* 点阵纹理 */}
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#F0F0F0 1px, transparent 1px)', backgroundSize: '24px 24px' }}
        />
        <div className="absolute inset-0 opacity-[0.03] watermark-text text-[16vw] leading-none flex items-center justify-center select-none">
          {product.name.en.toUpperCase()}
        </div>
        {/* 几何装饰 */}
        <div className="absolute top-8 right-8 w-12 h-12 bg-[#D02020] border-4 border-[#121212] hidden sm:block" />
        <div className="absolute bottom-8 right-20 w-8 h-8 bg-[#1040C0] border-4 border-[#121212] rounded-full hidden sm:block" />
        <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Product Visual — 默认灰度 */}
          <div className="aspect-square bg-white/5 border-4 border-white/20 flex items-center justify-center relative overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-300">
            <div
              className="w-40 h-40 rounded-full border-4 border-white/30"
              style={{ backgroundColor: product.image }}
            />
            {/* 装饰环 */}
            <div className="absolute inset-8 border border-white/10 rounded-full" />
            <div className="absolute inset-16 border border-white/5 rounded-full" />
            {/* 几何角饰 */}
            <div className="absolute top-4 right-4 w-6 h-6 bg-[#F0C020] border-4 border-white/30 rotate-45" />
          </div>

          {/* Product Info */}
          <div>
            <div
              className="inline-block px-3 py-1 text-xs font-black uppercase tracking-widest text-white border-2 border-white/30 mb-6"
              style={{ backgroundColor: categoryColors[product.category] }}
            >
              {categoryLabels[product.category]}
            </div>

            <h1 className="heading-bauhaus text-4xl sm:text-6xl lg:text-7xl mb-4 text-white">
              {product.name.en}
            </h1>
            <p className="font-medium text-lg text-white/50 mb-8">
              {product.name.es}
            </p>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="border-2 border-white/30 p-4 relative">
                <div className="label-bauhaus text-white/40 text-[10px] mb-1">{locale === "es" ? "Material" : "Material"}</div>
                <div className="font-black uppercase tracking-tight text-lg text-white">{product.material}</div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#F0C020] border-2 border-white/30" />
              </div>
              <div className="border-2 border-white/30 p-4 relative">
                <div className="label-bauhaus text-white/40 text-[10px] mb-1">{locale === "es" ? "Estilo" : "Style"}</div>
                <div className="font-black uppercase tracking-tight text-lg text-white">{product.style}</div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#D02020] border-2 border-white/30 rounded-full" />
              </div>
            </div>

            {/* Colors */}
            <div className="mb-8">
              <div className="label-bauhaus text-white/40 text-[10px] mb-3">{locale === "es" ? "Colores Disponibles" : "Available Colors"}</div>
              <div className="flex items-center gap-3">
                {product.colors.map((c) => (
                  <div key={c} className="flex flex-col items-center gap-1">
                    <div
                      className="w-10 h-10 rounded-full border-2 border-white/40"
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
                    />
                    <span className="text-[10px] font-bold text-white/60">{c}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <Link
              href="/contact"
              className="btn-bauhaus btn-yellow text-sm"
            >
              {t("inquiry")} →
            </Link>
          </div>
        </div>
      </section>

      {/* Section2: Related Products — 灰底（规范节奏：黑→灰） */}
      <section className="bg-[#F0F0F0] py-16 sm:py-24 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-6">
          <h2 className="heading-bauhaus text-3xl sm:text-4xl mb-8 text-[#121212]">
            {locale === "es" ? "Productos Relacionados" : "Related Products"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allProducts
              .filter((p) => p.category === product.category && p.slug !== product.slug)
              .slice(0, 3)
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/products/${p.slug}`}
                  className="group block bg-white card-bauhaus"
                >
                  <div
                    className="aspect-[4/3] flex items-center justify-center bg-[#F0F0F0] group-hover:bg-[#121212] transition-colors duration-300 relative overflow-hidden"
                  >
                    <div
                      className="w-12 h-12 rounded-full border-4 border-[#121212]/20 group-hover:border-white/30 transition-colors duration-300"
                      style={{ backgroundColor: p.image }}
                    />
                    {/* 几何角饰 */}
                    <div
                      className="absolute top-3 right-3 w-4 h-4 border-2 border-[#121212]/20 group-hover:border-white/30 transition-colors duration-300"
                      style={{ backgroundColor: categoryColors[p.category] }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-black uppercase tracking-tight text-sm text-[#121212] group-hover:text-[#1040C0] transition-colors">
                      {p.name.en}
                    </h3>
                    <p className="text-xs text-[#121212]/50 mt-1 font-medium">{p.material} • {p.style}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
        {/* 几何装饰 */}
        <div className="absolute top-6 right-6 w-10 h-10 bg-[#D02020] border-4 border-[#121212] rotate-45 hidden sm:block" />
      </section>
    </main>
  );
}
