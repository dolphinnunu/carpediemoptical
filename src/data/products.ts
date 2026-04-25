export type Product = {
  slug: string;
  name: { en: string; es: string };
  category: "sunglasses" | "optical" | "reading";
  material: string;
  colors: string[];
  style: string;
  image: string; // placeholder color
  featured: boolean;
};

export const products: Product[] = [
  // Sunglasses
  {
    slug: "aviator-classic",
    name: { en: "Aviator Classic", es: "Aviator Clásico" },
    category: "sunglasses",
    material: "Metal",
    colors: ["Black", "Gold", "Silver"],
    style: "Aviator",
    image: "#1040C0",
    featured: true,
  },
  {
    slug: "wayfarer-pro",
    name: { en: "Wayfarer Pro", es: "Wayfarer Pro" },
    category: "sunglasses",
    material: "Acetate",
    colors: ["Black", "Tortoise", "Navy"],
    style: "Wayfarer",
    image: "#D02020",
    featured: true,
  },
  {
    slug: "sport-shield",
    name: { en: "Sport Shield", es: "Sport Shield" },
    category: "sunglasses",
    material: "TR90",
    colors: ["Black", "White", "Red"],
    style: "Sport",
    image: "#0D1B2A",
    featured: false,
  },
  {
    slug: "round-vintage",
    name: { en: "Round Vintage", es: "Round Vintage" },
    category: "sunglasses",
    material: "Metal",
    colors: ["Gold", "Rose Gold", "Black"],
    style: "Round",
    image: "#F0C020",
    featured: true,
  },
  {
    slug: "cat-eye-luxe",
    name: { en: "Cat Eye Luxe", es: "Cat Eye Luxe" },
    category: "sunglasses",
    material: "Acetate",
    colors: ["Tortoise", "Black", "Pink"],
    style: "Cat Eye",
    image: "#D02020",
    featured: false,
  },
  {
    slug: "oversized-square",
    name: { en: "Oversized Square", es: "Oversized Square" },
    category: "sunglasses",
    material: "Acetate",
    colors: ["Black", "Brown", "Havana"],
    style: "Square",
    image: "#0D1B2A",
    featured: false,
  },
  // Optical Frames
  {
    slug: "titanium-minimal",
    name: { en: "Titanium Minimal", es: "Titanium Minimal" },
    category: "optical",
    material: "Titanium",
    colors: ["Silver", "Gunmetal", "Gold"],
    style: "Round",
    image: "#888888",
    featured: true,
  },
  {
    slug: "acetate-bold",
    name: { en: "Acetate Bold", es: "Acetate Bold" },
    category: "optical",
    material: "Acetate",
    colors: ["Black", "Tortoise", "Navy"],
    style: "Square",
    image: "#1040C0",
    featured: true,
  },
  {
    slug: "half-rim-classic",
    name: { en: "Half Rim Classic", es: "Half Rim Classic" },
    category: "optical",
    material: "Metal",
    colors: ["Black", "Silver"],
    style: "Rectangle",
    image: "#333333",
    featured: false,
  },
  {
    slug: "full-rim-modern",
    name: { en: "Full Rim Modern", es: "Full Rim Modern" },
    category: "optical",
    material: "TR90",
    colors: ["Black", "Blue", "Green"],
    style: "Rectangle",
    image: "#1040C0",
    featured: false,
  },
  {
    slug: "geometric-titanium",
    name: { en: "Geometric Titanium", es: "Geometric Titanium" },
    category: "optical",
    material: "Titanium",
    colors: ["Silver", "Rose Gold"],
    style: "Geometric",
    image: "#F0C020",
    featured: true,
  },
  // Reading Glasses
  {
    slug: "classic-reading",
    name: { en: "Classic Reading", es: "Classic Reading" },
    category: "reading",
    material: "Acetate",
    colors: ["Tortoise", "Black", "Red"],
    style: "Round",
    image: "#D02020",
    featured: true,
  },
  {
    slug: "spring-hinge-comfort",
    name: { en: "Spring Hinge Comfort", es: "Spring Hinge Comfort" },
    category: "reading",
    material: "TR90",
    colors: ["Black", "Brown", "Navy"],
    style: "Rectangle",
    image: "#1040C0",
    featured: false,
  },
  {
    slug: "foldable-pocket",
    name: { en: "Foldable Pocket", es: "Foldable Pocket" },
    category: "reading",
    material: "Metal",
    colors: ["Gold", "Silver", "Black"],
    style: "Round",
    image: "#F0C020",
    featured: true,
  },
  {
    slug: "lightweight-reading",
    name: { en: "Lightweight Reading", es: "Lightweight Reading" },
    category: "reading",
    material: "TR90",
    colors: ["Black", "White", "Pink"],
    style: "Rectangle",
    image: "#888888",
    featured: false,
  },
];

export const materials = ["Metal", "Acetate", "TR90", "Titanium"];
export const colors = ["Black", "Gold", "Silver", "Tortoise", "Navy", "Red", "Rose Gold", "Brown"];
export const styles = ["Aviator", "Wayfarer", "Sport", "Round", "Cat Eye", "Square", "Rectangle", "Geometric"];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function filterProducts(category?: string, material?: string, color?: string, style?: string): Product[] {
  return products.filter((p) => {
    if (category && category !== "all" && p.category !== category) return false;
    if (material && material !== "all" && p.material !== material) return false;
    if (color && color !== "all" && !p.colors.includes(color)) return false;
    if (style && style !== "all" && p.style !== style) return false;
    return true;
  });
}
