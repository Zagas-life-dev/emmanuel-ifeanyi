import type { Metadata } from "next";
import { Bebas_Neue, Jost } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas-neue",
  subsets: ["latin"],
});

const jost = Jost({
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Emmanuel Ifeanyi | Video Editor",
  description: "Portfolio of Emmanuel Ifeanyi, a Video Editor based in Abuja, Nigeria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${jost.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
