import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

// Brand Bible v2 lock: Playfair Display at Light/Regular/Medium only
// (never Bold), Lato for body.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  // [DRAFT - ELLE TO APPROVE] title + description
  title: "Elle Lane, life coach for women in transition",
  description:
    "ICF-certified coaching for women rethinking identity, purpose, and what comes next. Start with a two-minute self-assessment.",
};

export const viewport = {
  themeColor: "#f4efea",
  colorScheme: "light" as const,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable} antialiased`}>
      <body className="min-h-[100dvh] bg-paper text-ink">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
