
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Diamond } from 'lucide-react';

export const Logo = ({ className }: { className?: string }) => (
  <Link href="/" className={cn("flex items-center gap-2", className)}>
     <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-label="Argent Diamond"
    >
      <path d="M12 2L2 8.5L12 22L22 8.5L12 2Z" />
      <path d="M2 8.5L12 15L22 8.5" />
      <path d="M12 2V22" />
    </svg>
    <div
      className="font-headline text-3xl font-semibold tracking-widest"
      aria-label="Argent"
    >
      ARGENT
    </div>
  </Link>
);
