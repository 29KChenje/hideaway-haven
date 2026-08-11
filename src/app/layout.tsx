import "../styles/globals.css";
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import AIConcierge from "../components/AIConcierge";
import { LocaleProvider } from "../contexts/LocaleContext";

export const metadata = {
  title: "Hideaway Haven - Your Home Away From Home",
  description: "Luxury boutique guesthouse in Cape Town, South Africa.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "Hideaway Haven",
    description: "Luxury boutique guesthouse in Cape Town, South Africa.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className="bg-warmwhite">
        <div className="min-h-screen flex flex-col bg-warmwhite">
          <LocaleProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
            <AIConcierge />
          </LocaleProvider>
        </div>

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LodgingBusiness",
            name: "Hideaway Haven",
            description: "Luxury boutique guesthouse in Cape Town, South Africa",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Cape Town",
              addressCountry: "ZA",
            },
          })}
        </script>
      </body>
    </html>
  );
}
