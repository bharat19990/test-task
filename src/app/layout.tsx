import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SecurePay — Payment Gateway',
  description:
    'A production-quality frontend payment gateway simulation built with Next.js 15, TypeScript, and modern fintech-inspired design.',
  keywords: ['payment gateway', 'fintech', 'next.js', 'typescript'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
