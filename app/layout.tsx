import type { Metadata, Viewport } from "next";
import { DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "CleanSofa Algarve | Limpeza Profissional de Estofados",
  description:
    "Limpeza profissional de sofás, colchões e automóveis em todo o Algarve. Faro, Albufeira, Lagos, Portimão, Tavira e mais. Garantia total ou repetimos gratuitamente.",
  keywords: [
    "limpeza sofás Algarve",
    "limpeza estofados Faro",
    "limpeza colchões Albufeira",
    "higienização sofás Lagos",
    "limpeza automóvel Portimão",
  ],
  openGraph: {
    title: "CleanSofa Algarve | Limpeza Profissional de Estofados",
    description:
      "Limpeza profissional de sofás, colchões e automóveis em todo o Algarve. Garantia total.",
    locale: "pt_PT",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1f3d2b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" className={`${dmSans.variable} ${cormorant.variable}`}>
      <body className="bg-[#faf8f4]">{children}</body>
    </html>
  );
}
