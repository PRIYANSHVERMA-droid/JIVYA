import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { LanguageProvider } from "@/context/language-context";
import { GoogleTranslateBridge } from "@/components/common/google-translate-bridge";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jivyya Healthcare Portal",
  description: "Doctor & Admin Clinical Management Platform",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 text-slate-900 min-h-screen antialiased`}>
        <ClerkProvider>
          <LanguageProvider>
            <GoogleTranslateBridge />
            {children}
          </LanguageProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
