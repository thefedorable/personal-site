import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import React from "react";
import ProgressBarProvider from "@/components/ui/progress-bar";

const figtree = localFont({
  src: '../../public/fonts/Figtree-VariableFont.ttf',
  variable: '--font-figtree',
  display: 'swap',
});

const manrope = localFont({
  src: '../../public/fonts/Manrope-VariableFont.ttf',
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Wait Times",
  description: "Create Cool Campaigns!",
};

/**
 * The Root Layout.
 * @param children Children components.
 * @returns The Root Layout.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${figtree.variable} ${manrope.variable} antialiased`}>
        <ProgressBarProvider>{children}</ProgressBarProvider>
      </body>
    </html>
  );
}
