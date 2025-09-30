'use client';

import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ConvexClientProvider } from '@/components/ConvexClientProvider';
import Sidebar from '@/components/Sidebar';
import { Authenticated, Unauthenticated } from 'convex/react';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ConvexClientProvider>
          <Authenticated>
            <div className="flex">
              <Sidebar />
              <div className="flex-1 min-h-screen">{children}</div>
            </div>
          </Authenticated>
          <Unauthenticated>
            <div className="min-h-screen">{children}</div>
          </Unauthenticated>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
