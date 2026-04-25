import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mars Eyewear - Premium Eyewear from Wenzhou",
  description:
    "Your trusted B2B partner for sunglasses, optical frames, and reading glasses. Over 15 years of manufacturing excellence.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
