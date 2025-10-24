
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from 'next/navigation';
import { Logo } from "@/components/logo";
import { useCart } from "@/context/cart-context";
import { Cart } from "./cart";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { setIsCartOpen, cartItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-colors duration-300",
          isScrolled ? "bg-background/80 backdrop-blur-sm border-b" : "bg-transparent text-white",
           (pathname ==='/about' || pathname.startsWith('/collections')) && !isScrolled ? "text-foreground" : ""
        )}
      >
        <div className="container mx-auto flex h-24 items-center justify-between px-4 md:px-6">
          <div className="flex-1 flex justify-start md:hidden">
             <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(true)}>
                <Menu className="h-6 w-6" />
             </Button>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm justify-start flex-1">
              {navLinks.slice(0,2).map(link => (
                <Link key={link.href} href={link.href} className={cn("transition-colors hover:text-primary tracking-wider uppercase text-xs font-medium", pathname === link.href ? "text-primary" : "")}>
                    {link.label}
                </Link>
              ))}
          </nav>
          
          <div className="flex-1 flex justify-center">
            <Logo />
          </div>


          <nav className="hidden md:flex items-center gap-6 text-sm justify-end flex-1">
              {navLinks.slice(2).map(link => (
                <Link key={link.href} href={link.href} className={cn("transition-colors hover:text-primary tracking-wider uppercase text-xs font-medium", pathname === link.href ? "text-primary" : "")}>
                    {link.label}
                </Link>
              ))}
                <Button variant="ghost" size="icon" onClick={() => setIsCartOpen(true)} className="relative">
                    <ShoppingBag className="h-5 w-5" />
                    {cartItems.length > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                            {cartItems.length}
                        </span>
                    )}
                </Button>
          </nav>
        </div>
      </header>

      <Cart />

      <AnimatePresence>
        {isMenuOpen && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "circOut" }}
                className="fixed inset-0 bg-background z-[100] flex flex-col items-center justify-center"
            >
                <Button variant="ghost" size="icon" onClick={closeMenu} className="absolute top-8 right-4">
                    <X className="h-7 w-7" />
                </Button>
                <motion.nav 
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { 
                            opacity: 1,
                            transition: { staggerChildren: 0.1, delayChildren: 0.2 } 
                        }
                    }}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center gap-8"
                >
                    {[...navLinks, {href: "/brands", label:"Brands"}, {href: "/events", label:"Events"}, {href:"/lifestyle", label:"Lifestyle"}].map(link => (
                      <motion.div
                        key={link.href}
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        transition={{ ease: "circOut", duration: 0.5}}
                      >
                        <Link 
                            href={link.href} 
                            className="text-4xl font-headline transition-colors hover:text-primary"
                            onClick={closeMenu}
                        >
                            {link.label}
                        </Link>
                      </motion.div>
                    ))}
                     <Button variant="ghost" size="lg" onClick={() => { closeMenu(); setIsCartOpen(true); }} className="text-4xl font-headline transition-colors hover:text-primary relative">
                        Cart ({cartItems.length})
                    </Button>
                </motion.nav>
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
