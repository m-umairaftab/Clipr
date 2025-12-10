import type { Metadata } from "next";
import { montserrat } from "@/theme/font";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "ClipR",
  description:
    "Download videos from YouTube, TikTok, Instagram, Twitter, and more — all in one fast, secure app. Save your favorite content across platforms with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={montserrat.className}>
          <ThemeProvider attribute={'class'} defaultTheme="light">{children}</ThemeProvider>
      </body>
    </html>
  );
}
