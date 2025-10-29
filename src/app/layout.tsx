import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { MainLayout } from '@/components/layout/main-layout';
import { Toaster } from '@/components/ui/toaster';
import { TranslationsProvider } from '@/hooks/use-translations';
import { FlowiseChatbot } from '@/components/flowise-chatbot';
import { DataProvider } from '@/hooks/use-data';

export const metadata: Metadata = {
  title: 'AquaHack',
  description: 'Reporting water contamination issues instantly.',
  // To change the app icon, place your icon files (e.g., icon.png, apple-touch-icon.png)
  // in a 'public' directory in the root of your project.
  icons: {
    icon: '/icon.png', // For Android home screen
    apple: '/apple-touch-icon.png', // For iOS home screen
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased')}>
        <TranslationsProvider>
          <DataProvider>
            <MainLayout>{children}</MainLayout>
            <FlowiseChatbot />
            <Toaster />
          </DataProvider>
        </TranslationsProvider>
      </body>
    </html>
  );
}
