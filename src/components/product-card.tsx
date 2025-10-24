
'use client';
import { useState } from 'react';
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Heart, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/hooks/use-toast";

type ProductImage = {
    url: string;
    alt: string;
    hint: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  images: ProductImage[];
  href: string;
  category?: string;
  sizes?: string[];
  colors?: string[];
};

type ProductCardProps = {
  product: Product;
  className?: string;
};

export function ProductCard({ product, className }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [isHovered, setIsHovered] = useState(false);

  const mainImage = product.images[0]?.url || product.imageUrl;
  const hoverImage = product.images[1]?.url || mainImage;

  const handleQuickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    const size = product.sizes?.[0];
    const color = product.colors?.[0];

    if (size && color) {
        addToCart(product, 1, size, color);
        toast({
            title: "Added to cart",
            description: `${product.name} has been added to your cart.`,
        });
    } else {
        toast({
            title: "More details needed",
            description: `Please select options for ${product.name} on the product page.`,
            variant: "destructive",
            action: (
                <Button asChild variant="secondary" size="sm">
                    <Link href={product.href}>View Product</Link>
                </Button>
            )
        });
    }
  }

  return (
    <div 
        className={cn("group relative text-left", className)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
    >
       <Link href={product.href} className="block">
        <div className="overflow-hidden rounded-md relative aspect-[3/4] w-full shadow-sm">
            <AnimatePresence>
                <motion.div
                    key={isHovered ? 'hover' : 'main'}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute inset-0"
                >
                    <img
                        src={isHovered ? hoverImage : mainImage}
                        alt={product.name}
                        className="object-cover object-center w-full h-full"
                        data-ai-hint={product.imageHint}
                    />
                </motion.div>
            </AnimatePresence>
        </div>
      </Link>
      
      <div className="mt-4 flex flex-col">
        <div className='flex justify-between items-start'>
            <div className='flex-1'>
                 <p className="text-xs text-muted-foreground uppercase tracking-wider">{product.category}</p>
                 <h3 className="text-sm font-medium text-foreground pr-4">
                    <Link href={product.href} className="hover:text-primary transition-colors duration-300">
                        <span aria-hidden="true" className="absolute inset-0" />
                        {product.name}
                    </Link>
                </h3>
            </div>
            <p className="text-sm font-semibold text-foreground mt-1">${product.price.toFixed(2)}</p>
        </div>
         
        <div className="flex items-center justify-between mt-4">
             <div className="flex items-center gap-1.5">
                {product.colors?.slice(0, 3).map(color => (
                    <div key={color} className="h-4 w-4 rounded-full border" style={{ backgroundColor: color.toLowerCase() === 'blush' ? '#FEC5BB' : color.toLowerCase() }}></div>
                ))}
                {product.colors && product.colors.length > 3 && <div className='text-xs text-muted-foreground'>+{product.colors.length - 3}</div>}
            </div>

            <div className="flex items-center gap-2">
                 <motion.div
                    initial="rest"
                    whileHover="hover"
                    animate="rest"
                    className="relative"
                 >
                    <Button variant="ghost" size="icon" className="group-hover:bg-accent" onClick={handleQuickAdd}>
                         <motion.div variants={{ rest: { width: 'auto', opacity: 1 }, hover: { width: 0, opacity: 0 } }}>
                            <ShoppingBag className="h-5 w-5"/>
                        </motion.div>
                        <motion.span 
                            variants={{ rest: { display: 'none', opacity: 0 }, hover: { display: 'block', opacity: 1 } }}
                            className="absolute whitespace-nowrap text-sm"
                        >
                            Quick Add
                        </motion.span>
                    </Button>
                </motion.div>

                <Button variant="ghost" size="icon" className="group-hover:bg-accent" onClick={(e) => { e.preventDefault(); e.stopPropagation(); console.log('Favorited'); }}>
                    <Heart className="h-5 w-5" />
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
