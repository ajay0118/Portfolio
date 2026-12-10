import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "AJAYVENKATESH PS — Backend Developer",
  description: "Portfolio of AJAYVENKATESH PS, a Backend Developer specialising in Node.js, TypeScript and NestJS.",
  openGraph: { title: "AJAYVENKATESH PS — Backend Developer", description: "Backend systems, thoughtfully engineered.", type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full flex flex-col"><ThemeProvider>{children}</ThemeProvider></body>
    </html>
  );
}
