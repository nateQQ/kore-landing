import type { Metadata } from "next";
import { Be_Vietnam_Pro, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-jost",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["300"],
  style: ["italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "KORE — Sức khoẻ đúng cách, từ nguồn đúng",
  description:
    "KORE mang đến thực phẩm bổ sung cao cấp từ Canada — chính hãng, đúng liều, được tư vấn bởi đội ngũ dược sĩ chuyên nghiệp.",
  openGraph: {
    title: "KORE — Sức khoẻ đúng cách, từ nguồn đúng",
    description:
      "Thực phẩm bổ sung cao cấp từ CanPrev Canada. Chính hãng, đúng liều, tư vấn bởi dược sĩ.",
    images: ["/images/social/og-1200x630.png"],
    type: "website",
    locale: "vi_VN",
  },
  icons: {
    icon: [
      { url: "/images/favicons/favicon-32.png", sizes: "32x32" },
      { url: "/images/favicons/favicon-16.png", sizes: "16x16" },
    ],
    apple: "/images/favicons/apple-touch-icon-180.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${beVietnam.variable} ${cormorant.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
