import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sprite — Born to Refresh. Obey Your Thirst.",
  description: "Experience the ultimate lemon-lime refreshment. Cutting through the noise since 1961 with zero compromise. Grab a Sprite and feel alive.",
  keywords: "Sprite, soda, refresh, lemon-lime, soft drink, carbonated, zero sugar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-white text-brand-dark overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
