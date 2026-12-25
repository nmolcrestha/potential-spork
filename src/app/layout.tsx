import type { Metadata } from "next";
import { Anek_Latin, Kalam } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const anekLatin = Anek_Latin({
  subsets: ["latin"],
  variable: "--font-anek-latin",
});

const kalam = Kalam({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-kalam",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${anekLatin.variable} ${kalam.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
