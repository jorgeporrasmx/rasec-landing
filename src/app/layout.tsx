import type { Metadata } from "next";
import { Inter, Rajdhani } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "RASEC | Impresión 3D en México - Reconocimientos y Prototipos",
  description:
    "Servicio de impresión 3D profesional en México. Fabricamos reconocimientos corporativos, trofeos personalizados y prototipos con envío express a todo el país.",
  keywords: [
    "impresión 3D",
    "reconocimientos corporativos",
    "trofeos personalizados",
    "prototipos 3D",
    "México",
    "fabricación aditiva",
  ],
  authors: [{ name: "RASEC" }],
  openGraph: {
    title: "RASEC - Impresión 3D Profesional en México",
    description:
      "Reconocimientos, trofeos y prototipos con la más alta calidad",
    url: "https://rasec.mx",
    siteName: "RASEC",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RASEC - Impresión 3D Profesional en México",
    description:
      "Reconocimientos, trofeos y prototipos con la más alta calidad",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.variable} ${rajdhani.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
