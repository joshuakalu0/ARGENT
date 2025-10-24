
import Link from 'next/link';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Twitter, Instagram, Facebook } from 'lucide-react';
import { Logo } from './logo';

export function Footer() {
  return (
    <footer className="bg-background text-foreground border-t">
      <div className="container mx-auto px-4 pt-16 pb-8 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-3">
             <Logo />
             <p className="text-muted-foreground text-sm mt-4 max-w-xs">Elegance Redefined. Timeless pieces for the modern soul.</p>
          </div>
          <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-8">
             <div>
                <h3 className="font-semibold mb-4 font-headline tracking-wider">Shop</h3>
                <ul className="space-y-3 text-sm">
                  <li><Link href="/shop" className="text-muted-foreground hover:text-foreground">Collection</Link></li>
                  <li><Link href="#" className="text-muted-foreground hover:text-foreground">New Arrivals</Link></li>
                  <li><Link href="#" className="text-muted-foreground hover:text-foreground">Best Sellers</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4 font-headline tracking-wider">Explore</h3>
                <ul className="space-y-3 text-sm">
                  <li><Link href="/lookbook" className="text-muted-foreground hover:text-foreground">Lookbook</Link></li>
                  <li><Link href="/lifestyle" className="text-muted-foreground hover:text-foreground">Lifestyle</Link></li>
                   <li><Link href="/events" className="text-muted-foreground hover:text-foreground">Events</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4 font-headline tracking-wider">About</h3>
                <ul className="space-y-3 text-sm">
                  <li><Link href="/about" className="text-muted-foreground hover:text-foreground">Our Story</Link></li>
                   <li><Link href="/brands" className="text-muted-foreground hover:text-foreground">Our Brands</Link></li>
                  <li><Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4 font-headline tracking-wider">Connect</h3>
                <div className="flex space-x-4 mt-4">
                  <Link href="#" className="text-muted-foreground hover:text-foreground"><Instagram className="h-5 w-5" /></Link>
                  <Link href="#" className="text-muted-foreground hover:text-foreground"><Facebook className="h-5 w-5" /></Link>
                  <Link href="#" className="text-muted-foreground hover:text-foreground"><Twitter className="h-5 w-5" /></Link>
                </div>
              </div>
          </div>
        </div>
        <div className="mt-16 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Argent. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
