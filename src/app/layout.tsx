import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "شركة سيف العمارة للمقاولات | تجربة رقمية فاخرة",
  description: "شركة سيف العمارة للمقاولات - رائدة في قطاع المقاولات والتطوير العمراني في المملكة العربية السعودية. تجربة رقمية استثنائية تعكس الفخامة والجودة.",
  keywords: ["مقاولات", "تطوير عمراني", "سيف العمارة", "السعودية", "بناء", "تشطيب", "هندسة"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${inter.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}

