import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import "./globals.css";
import { AppStateProvider } from "@/hooks/useAppState";
import NavBar from "@/components/NavBar";

const baloo = Baloo_2({
  subsets: ["latin"],
  variable: "--font-baloo",
  weight: ["500", "600", "700", "800"],
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "PrepRoo — AI Study Coach & Gamified Mock Exam Platform",
  description:
    "PrepRoo is an AI-style study coach and gamified mock exam platform for Aussie high school students preparing for selective, scholarship, and school assessments. Prep smarter. Stay motivated. Improve every week.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${baloo.variable} ${nunito.variable} font-sans text-ink-800 antialiased`}>
        <AppStateProvider>
          <NavBar />
          <main className="min-h-screen pb-16 pt-4">{children}</main>
          <footer className="border-t border-ink-100 bg-white py-8 text-center text-sm text-ink-400">
            <p>
              PrepRoo is a demo prototype built for a university MVP project — no real
              payments, accounts, or data leave your browser.
            </p>
          </footer>
        </AppStateProvider>
      </body>
    </html>
  );
}
