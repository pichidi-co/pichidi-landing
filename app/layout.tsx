import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { digiNozha, irYekan } from "@/lib/fonts";
import { ogImage, site } from "@/lib/seo/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s | پیچیدی",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "BusinessApplication",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [ogImage.brand],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [{ url: ogImage.brand.url, alt: ogImage.brand.alt }],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  other: {
    "msapplication-TileColor": "#0A4C8B",
    "msapplication-config": "/browserconfig.xml",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A4C8B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" data-scroll-behavior="smooth">
      <body
        className={`${digiNozha.variable} ${irYekan.variable} font-ir-yekan`}
      >
        {children}

        <Script id="goftino-widget" strategy="lazyOnload">
          {`
            !function(){
              var i="Uz1yxd",d=document,
              g=d.createElement("script"),
              s="https://www.goftino.com/widget/"+i,
              l=localStorage.getItem("goftino_"+i);
              g.type="text/javascript";
              g.async=!0;
              g.src=l?s+"?o="+l:s;
              d.getElementsByTagName("head")[0].appendChild(g);
            }();
          `}
        </Script>
      </body>
    </html>
  );
}
