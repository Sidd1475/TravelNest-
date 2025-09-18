import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "TravelNest — Explore the world",
  description: "Modern travel agency landing page built with Next.js and Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-zinc-50 antialiased`}>
        <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/90 border-b border-zinc-200">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <a href="/" className="text-lg font-bold">TravelNest</a>
            <nav className="hidden gap-6 text-sm text-zinc-700 sm:flex">
              <a href="#destinations" className="hover:text-black">Destinations</a>
              <a href="#packages" className="hover:text-black">Packages</a>
              <a href="#" className="hover:text-black">Contact</a>
            </nav>
            <a href="#packages" className="rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--brand-dark)]">Plan a trip</a>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
