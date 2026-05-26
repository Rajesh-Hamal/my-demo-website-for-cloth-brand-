import type { Metadata } from "next";
import { Syne, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/effects/LoadingScreen";
import { LiveChat } from "@/components/ui/LiveChat";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Sakura Street Luxury | Premium Anime Streetwear",
  description:
    "Custom anime pants & sneakers. Japanese streetwear meets cyberpunk luxury fashion.",
  keywords: ["anime streetwear", "custom pants", "custom sneakers", "sakura fashion"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${syne.variable} ${notoJp.variable} gradient-mesh min-h-screen font-sans antialiased`}
      >
        <ThemeProvider>
          <SmoothScroll>
            <LoadingScreen />
            <Navbar />
            <main className="page-transition">{children}</main>
            <Footer />
            <LiveChat />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
