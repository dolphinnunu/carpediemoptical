import { client } from "./sanity";
import { products as mockProducts, getProductBySlug as mockGetBySlug, getFeaturedProducts as mockGetFeatured, filterProducts as mockFilter } from "@/data/products";

export type Product = {
  slug: string;
  name: { en: string; es: string };
  description?: { en: string; es: string };
  category: "sunglasses" | "optical" | "reading";
  material: string;
  colors: string[];
  style: string;
  image?: any;
  featured: boolean;
};

// Check if Sanity is configured
const isSanityConfigured = () => {
  return (
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== "your-project-id"
  );
};

// GROQ queries
const productFields = `{
  "slug": slug.current,
  name,
  description,
  category,
  material,
  colors,
  style,
  image,
  featured
}`;

const allProductsQuery = `*[_type == "product"] ${productFields}`;
const productBySlugQuery = `*[_type == "product" && slug.current == $slug][0] ${productFields}`;
const featuredProductsQuery = `*[_type == "product" && featured == true] ${productFields}`;

// Fetch all products
export async function getAllProducts(): Promise<Product[]> {
  if (!isSanityConfigured()) {
    return mockProducts;
  }

  try {
    return await client.fetch(allProductsQuery);
  } catch (error) {
    console.error("Sanity fetch failed, falling back to mock data:", error);
    return mockProducts;
  }
}

// Get product by slug
export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  if (!isSanityConfigured()) {
    return mockGetBySlug(slug);
  }

  try {
    return await client.fetch(productBySlugQuery, { slug });
  } catch (error) {
    console.error("Sanity fetch failed, falling back to mock data:", error);
    return mockGetBySlug(slug);
  }
}

// Get featured products
export async function getFeaturedProducts(): Promise<Product[]> {
  if (!isSanityConfigured()) {
    return mockGetFeatured();
  }

  try {
    return await client.fetch(featuredProductsQuery);
  } catch (error) {
    console.error("Sanity fetch failed, falling back to mock data:", error);
    return mockGetFeatured();
  }
}

// Filter products
export async function filterProducts(
  category?: string,
  material?: string,
  color?: string,
  style?: string
): Promise<Product[]> {
  const allProducts = await getAllProducts();
  
  return allProducts.filter((p) => {
    if (category && category !== "all" && p.category !== category) return false;
    if (material && material !== "all" && p.material !== material) return false;
    if (color && color !== "all" && !p.colors.includes(color)) return false;
    if (style && style !== "all" && p.style !== style) return false;
    return true;
  });
}

// Get all slugs for static generation
export async function getAllSlugs(): Promise<string[]> {
  if (!isSanityConfigured()) {
    return mockProducts.map((p) => p.slug);
  }

  try {
    const products = await client.fetch(`*[_type == "product"] { "slug": slug.current }`);
    return products.map((p: any) => p.slug);
  } catch (error) {
    console.error("Sanity fetch failed, falling back to mock data:", error);
    return mockProducts.map((p) => p.slug);
  }
}
