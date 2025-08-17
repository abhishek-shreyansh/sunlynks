import type {Metadata} from 'next';
import './globals.css';
import { Inter, Lexend } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const lexend = Lexend({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-lexend',
});

export const metadata: Metadata = {
  title: 'Sunlynks',
  description: 'Your Bridge to a Brighter, Solar-Powered Future',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${lexend.variable} font-body antialiased`}>{children}</body>
    </html>
  );
}
