import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pure. Fresh. Premium. | Strawberry Juice",
  description: "Premium cold-pressed strawberry juice product showcase.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} antialiased`}
    >
      <body className="font-outfit bg-background text-foreground flex flex-col min-h-screen selection:bg-primary/30">
        {children}
      </body>
    </html>
  );
}
