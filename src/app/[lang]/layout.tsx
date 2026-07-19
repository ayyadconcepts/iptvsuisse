import type { Metadata, Viewport } from "next";
import { Inter, Russo_One } from "next/font/google";
import Script from "next/script";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { generateOrganizationJsonLd } from "@/lib/jsonld";
import { getDictionary } from "@/lib/dictionaries";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const russoOne = Russo_One({
  variable: "--font-russo-one",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  
  return {
    metadataBase: new URL('https://getiptv.ch'),
    title: {
      default: dict.metadata.title,
      template: `%s | GETIPTV Suisse`,
    },
    description: dict.metadata.description,
    keywords: [
      "iptv suisse",
      "abonnement iptv suisse",
      "iptv schweiz",
      "iptv svizzera"
    ],
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      siteName: "GETIPTV Suisse",
      title: dict.metadata.title,
      description: dict.metadata.description,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <html lang={lang} className={`${inter.variable} ${russoOne.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <Script
          id="organization-json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateOrganizationJsonLd()),
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground font-sans" suppressHydrationWarning>
        <Header lang={lang} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} dict={dict} />
      </body>
    </html>
  );
}
