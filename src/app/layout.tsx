import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AppleSocialDock } from "@/components/AppleSocialDock";
import { WhatsAppFloatingChat } from "@/components/WhatsAppFloatingChat";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | MahaRERA Reg. Real Estate Advisory in Thane`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "John Real Estate is a MahaRERA-registered real estate consultancy established in 2014 in Thane, Mumbai & Beyond. Defined By Trust | Driven By Expertise.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  icons: {
    icon: "/images/brand/favicon.png",
    apple: "/images/brand/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans antialiased">
        <Navbar />
        <AppleSocialDock />
        <WhatsAppFloatingChat />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
