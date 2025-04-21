// components/ui/theme-toggle.tsx
'use client';

import { useTheme } from '@/components/theme-provider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className={cn('w-9 px-0', className)}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        className={cn(
          'h-5 w-5 transition-all',
          theme === 'dark' ? 'scale-100' : 'scale-0'
        )}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
        />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        className={cn(
          'absolute h-5 w-5 transition-all',
          theme === 'light' ? 'scale-100' : 'scale-0'
        )}
      >
        <circle cx={12} cy={12} r={4} />
        <path
          strokeLinecap="round"
          strokeWidth={2}
          d="M12 2v2m0 16v2m-10-10H2m18 0h2m-4.2-5.8-1.4 1.4M5.6 5.6 4.2 4.2m12.8 12.8 1.4 1.4M5.6 18.4l-1.4 1.4"
        />
      </svg>
      <span className="sr-only">切换主题</span>
    </Button>
  );
}
