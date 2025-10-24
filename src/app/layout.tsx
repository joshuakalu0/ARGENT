
'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';
import { AnimatePresence } from 'framer-motion';
import { PageLoader } from '@/components/page-loader';
import { CartProvider } from '@/context/cart-context';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // This is a simulation. In a real app, you'd track resource loading.
    const timer = setTimeout(() => {
        setIsLoading(false);
    }, 1200); // Shortened for better feel

    // Cleanup on unmount or path change
    return () => {
      clearTimeout(timer);
      setIsLoading(true); // Reset on path change
    }
  }, [pathname]);


  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Inter:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <ThemeProvider>
          <CartProvider>
            <AnimatePresence mode="wait">
              {isLoading && <PageLoader />}
            </AnimatePresence>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <Toaster />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
