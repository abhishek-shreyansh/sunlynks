import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sun } from 'lucide-react';

export function LandingHeader() {
  return (
    <header className="px-4 lg:px-6 h-14 flex items-center shadow-sm bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <Link href="/" className="flex items-center justify-center" prefetch={false}>
        <Sun className="h-6 w-6 text-primary" />
        <span className="ml-2 text-xl font-bold">Sunlynks</span>
      </Link>
      <nav className="ml-auto flex gap-2 sm:gap-4">
        <Button variant="ghost" asChild>
          <Link href="/login">Login</Link>
        </Button>
        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/signup">Sign Up</Link>
        </Button>
      </nav>
    </header>
  );
}
