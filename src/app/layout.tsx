import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Procare Pharma and Specialities | Quality Medicines",
    template: "%s | Procare Pharma",
  },
  description:
    "Procare Pharma and Specialities — Chennai-based pharmaceutical marketing & distribution. Tablets, capsules, softgels and injectables.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body
        className={`${inter.className} flex min-h-full flex-col bg-background text-ink`}
      >
        <Header />
        <main className="flex-1 w-full overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
