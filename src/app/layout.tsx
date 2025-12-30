import { ThemeProvider } from 'next-themes';
import { ThemeSync } from './ThemeSync';
import Head from './head';
import { I18nProvider } from '@/components/providers';
import { montserrat } from '@/theme';
import Providers, { QueueController } from './Providers';
import { Toaster } from 'react-hot-toast';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <Head />
      <body className={`${montserrat.className}`}>
        <Providers>
          <I18nProvider>
            <ThemeProvider attribute={'class'} defaultTheme="light">
              <ThemeSync />
              <Toaster position="top-right" reverseOrder={false} />
              <QueueController />
              {children}
            </ThemeProvider>
          </I18nProvider>
        </Providers>
      </body>
    </html>
  );
}
