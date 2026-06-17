import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Exproof Ürünler, EMT Boruları ve Kablo Rakorları`,
    template: `%s | ${site.name}`,
  },
  description:
    "Adanex, exproof ürünler, EMT boru sistemleri, kablo rakorları, spiral boru ve endüstriyel elektrik ekipmanları ile güvenli ve dayanıklı çözümler sunar.",
  metadataBase: new URL("https://www.adanex.com.tr"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`min-h-dvh antialiased ${inter.variable} ${montserrat.variable}`}
    >
      <body className="flex min-h-dvh flex-col font-sans text-[#46515c]">
        {children}
      </body>
    </html>
  );
}
