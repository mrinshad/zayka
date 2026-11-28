import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zayka — Authentic Arabian Taste",
  description:
    "Zayka masalas: Alfaham, Fish, Kabab, Madhooth, Mandhi, Shawarma, Shawaya, Tikka and Chicken Fry.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#cf5a17",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/poppins-700.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/images/web/pouch-alfaham.webp" as="image" type="image/webp" />
      </head>
      <body>{children}</body>
    </html>
  );
}
