import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from 'next/link';
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eyesight - Ocular Disease Recognition",
  description: "AI-powered tool for detecting eye diseases through fundus image analysis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <nav className="p-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700">
            <div className="container mx-auto flex flex-wrap items-center justify-between">
              <Link href="/" className="text-xl font-bold">Eyesight</Link>
              <div className="flex space-x-4 items-center">
                <Link href="/" className="hover:underline">Home</Link>
                <Link href="/analysis" className="hover:underline">Analysis</Link>
                <Link href="/about" className="hover:underline">About</Link>
                <ThemeToggle />
              </div>
            </div>
          </nav>
          <main className="container mx-auto p-4 min-h-[calc(100vh-4rem)]">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}