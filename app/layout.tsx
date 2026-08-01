import type { Metadata } from "next";
import { IBM_Plex_Sans, Inter, JetBrains_Mono } from "next/font/google";
import { getPublicContent } from "@/lib/cms-store";
import "./globals.css";

const plex = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-plex",
  weight: ["400", "500", "600", "700"]
});

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter"
});

const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"]
});

export async function generateMetadata(): Promise<Metadata> {
  const { company } = await getPublicContent();
  return {
    title: `${company.siteName} | Fire Extinguisher Manufacturer`,
    description:
      "B2B fire extinguisher manufacturer supplying dry powder, CO2, water-based and wheeled fire extinguishers for global distributors and industrial buyers."
  };
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plex.variable} ${inter.variable} ${mono.variable}`}>
        {children}
      </body>
    </html>
  );
}
