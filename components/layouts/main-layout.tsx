import React from 'react';
import Link from 'next/link';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-gray-200 py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold">G-Nexus AI</Link>
          <nav>
            <ul className="flex space-x-4">
              <li><Link href="/" className="hover:text-blue-600">首页</Link></li>
              <li><Link href="/about" className="hover:text-blue-600">关于</Link></li>
              <li><Link href="/contact" className="hover:text-blue-600">联系</Link></li>
            </ul>
          </nav>
        </div>
      </header>
      
      <main className="flex-1 container mx-auto px-4 py-6">
        {children}
      </main>
      
      <footer className="bg-gray-100 py-4 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center text-gray-500">
          &copy; {new Date().getFullYear()} G-Nexus AI. 保留所有权利.
        </div>
      </footer>
    </div>
  );
}
