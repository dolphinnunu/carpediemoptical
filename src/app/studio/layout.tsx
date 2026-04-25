import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sanity Studio - Mars Eyewear",
  robots: "noindex,nofollow",
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
