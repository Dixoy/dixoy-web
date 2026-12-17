import type { Metadata } from "next";
import Storefront from "./Storefront";

export const metadata: Metadata = {
  title: "Tienda DIXOY | Regalos y productos personalizados",
  description:
    "Cotiza regalos personalizados, textiles y promocionales para personas y empresas, por unidad o en cantidad según el producto.",
  alternates: {
    canonical: "/tienda",
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Tienda DIXOY | Regalos y productos personalizados",
    description:
      "Personalizados, textiles y promocionales para regalar y para tu empresa.",
    images: [
      {
        alt: "Regalos y productos personalizados por DIXOY",
        height: 630,
        url: "/og-dixoy.png",
        width: 1200,
      },
    ],
    locale: "es_CO",
    siteName: "DIXOY",
    type: "website",
    url: "/tienda",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tienda DIXOY | Regalos y productos personalizados",
    description:
      "Personalizados, textiles y promocionales para regalar y para tu empresa.",
    images: ["/og-dixoy.png"],
  },
};

export default function StorePage() {
  return <Storefront />;
}
