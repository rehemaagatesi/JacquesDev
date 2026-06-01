import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TypeScript Calculator Utility',
  description: 'Interactive calculator demonstrating TypeScript function types',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
