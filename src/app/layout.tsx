import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { ClientBody } from "./ClientBody";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  title: "LeftClick AI / Nick Saraev",
  description: "The definitive AI growth partner for fast-moving B2B companies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClientBody className={`${interTight.variable} antialiased`}>
        {children}
      </ClientBody>
    </html>
  );
}
