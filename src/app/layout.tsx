import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { displayName, siteDescription, siteTitle, siteUrl } from "@/lib/site";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: displayName }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: siteTitle,
    title: siteTitle,
    description: siteDescription,
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription },
};

export const viewport: Viewport = {
  themeColor: "#2459d6",
  interactiveWidget: "resizes-content",
};

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="pt-BR">
    <body>{children}</body>
  </html>
);

export default RootLayout;
