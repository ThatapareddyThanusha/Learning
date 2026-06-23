// Upgrid — Root Layout with Providers
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-geist-sans' });

export const metadata: Metadata = {
  title: {
    default: 'Upgrid — AI/ML Learning Platform',
    template: '%s | Upgrid',
  },
  description:
    'A comprehensive AI/ML learning hub — navigate modules, track progress, build projects, and master the skills employers demand.',
  keywords: ['AI', 'ML', 'LLM', 'RAG', 'LangChain', 'Python', 'Learning Platform'],
  authors: [{ name: 'Upgrid' }],
  creator: 'Upgrid',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0f1e' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
