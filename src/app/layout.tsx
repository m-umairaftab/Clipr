import type { Metadata } from "next";
import ThemeProvider from "./ThemeProvider";
import Providers from "./Providers";
import { montserrat } from "@/theme/font";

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
    <html lang="en">
      <body className={montserrat.className}>
        <Providers>
          <ThemeProvider>{children}</ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
