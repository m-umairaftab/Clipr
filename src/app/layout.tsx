import { montserrat } from "@/theme/font";
import { ThemeProvider } from "next-themes";
import Providers from "./Providers";
import { ThemeSync } from "./ThemeSync";
import Head from "./head";
import { I18nProvider } from "@/providers/I18nProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <Head />
      <body className={`${montserrat.className}`}>
        {/* <Providers> */}
        <I18nProvider>
          <ThemeProvider attribute={"class"} defaultTheme="light">
            <ThemeSync />
            {children}
          </ThemeProvider>
        </I18nProvider>
        {/* </Providers> */}
      </body>
    </html>
  );
}
