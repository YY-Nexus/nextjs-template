// components/ui/navbar.tsx
import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { MobileNav } from '@/components/ui/mobile-nav';

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode;
  items?: {
    href: string;
    label: string;
  }[];
}

export function Navbar({ className, logo, items = [], ...props }: NavbarProps) {
  return (
    <header
      className={cn(
        'w-full border-b border-border bg-background sticky top-0 z-40',
        className
      )}
      {...props}
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          {logo ? (
            <div className="flex items-center">{logo}</div>
          ) : (
            <Link href="/" className="flex items-center space-x-2">
              <span className="font-bold text-xl">模板项目</span>
            </Link>
          )}
          <nav className="hidden md:flex gap-6">
            {items.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <MobileNav items={items} />
        </div>
      </div>
    </header>
  );
}
