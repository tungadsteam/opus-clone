// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Opus Dashboard",
  description: "A modern dashboard UI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} flex bg-gray-900 text-white`}>
        <Sidebar />
        <div className="flex flex-col flex-1">
          <Header />
          <main className="p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
