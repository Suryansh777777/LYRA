import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUMINA | Heritage Fine Jewellery",
  description: "A digital atelier for a fine jewellery house where light, legacy, and meticulous craftsmanship converge. Each piece becomes an heirloom-in-waiting, a vessel of stories yet to be lived.",
  keywords: ["luxury jewellery", "fine jewellery", "heritage", "bespoke", "diamonds", "gold"],
  openGraph: {
    title: "LUMINA | Heritage Fine Jewellery",
    description: "We don't craft jewellery. We capture moments in light.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
