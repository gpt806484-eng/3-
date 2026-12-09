import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Baloo_Bhaijaan_2 } from "next/font/google";
import "./globals.css";
import { AgeProvider } from "@/components/AgeContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const arabicFont = Baloo_Bhaijaan_2({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  title: "شارع آمن، طفل آمن | السلامة المرورية للأطفال في فلسطين",
  description:
    "موقع تعليمي تفاعلي يعلّم الأطفال في فلسطين قواعد السلامة المرورية عبر الدروس والألعاب والحكايات. نتعلّم، ننتبه، ونصل بأمان.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${arabicFont.variable} antialiased min-h-screen flex flex-col`}>
        <AgeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AgeProvider>
      </body>
    </html>
  );
}
