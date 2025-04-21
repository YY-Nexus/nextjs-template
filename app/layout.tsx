// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/ui/navbar';
import { AuthProvider } from '@/lib/auth/auth-context';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Next.js 模板项目',
  description: '一个功能完善的Next.js模板项目，包含主题切换、组件库等功能',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className={inter.className}>
        <AuthProvider>
          <ThemeProvider defaultTheme="system" storageKey="theme">
            <div className="min-h-screen bg-background text-foreground">
              <Navbar 
                items={[
                  { href: '/', label: '首页' },
                  { href: '/components', label: '组件' },
                  { href: '/examples', label: '示例' },
                ]} 
              />
              <main className="container py-6">{children}</main>
            </div>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
