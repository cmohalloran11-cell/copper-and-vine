import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Copper & Vine Kitchen — Farm-inspired dining in Brooksville, FL",
  description:
    "An upscale-casual restaurant in downtown Brooksville serving seasonal American fare, craft cocktails, and locally sourced wines.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-cream text-charcoal">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
