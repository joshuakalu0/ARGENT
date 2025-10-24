
'use client';
import { useState, useEffect, useMemo } from 'react';
import { ProductCard, type Product } from "@/components/product-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { AnimatePresence, motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Filter, X } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';


const galleryContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const galleryItemVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const allProducts: Product[] = PlaceHolderImages.filter(img => img.id.startsWith('product-') || img.id.startsWith('lookbook-')).map((img, index) => ({
    id: img.id,
    name: `Luxe Sheer Blouse ${index + 1}`,
    price: 100 + Math.floor(index / 3) * 50,
    imageUrl: img.imageUrl,
    imageHint: img.imageHint,
    images: PlaceHolderImages.slice(index, index + 4).map(i => ({ url: i.imageUrl, alt: i.description, hint: i.imageHint })),
    href: `/product/${img.id}`,
    category: index % 3 === 0 ? 'Tops' : index % 3 === 1 ? 'Dresses' : 'Accessories',
    sizes: ['XS', 'S', 'M', 'L', 'XL'].slice(index % 5, (index % 5) + 3),
    colors: ['White', 'Black', 'Blush'].slice(index % 3, (index % 3)+2),
}));

function Filters() {
    const [priceRange, setPriceRange] = useState([100, 500]);
    return (
        <div className="space-y-6">
            <Accordion type="multiple" defaultValue={['category', 'price']} className="w-full">
                <AccordionItem value="category">
                    <AccordionTrigger className="text-base font-semibold">Category</AccordionTrigger>
                    <AccordionContent>
                        <div className="space-y-3">
                            {['Tops', 'Dresses', 'Accessories', 'Outerwear', 'Bottoms'].map(category => (
                                <div key={category} className="flex items-center space-x-2">
                                    <Checkbox id={`cat-${category}`} />
                                    <Label htmlFor={`cat-${category}`} className="text-sm font-normal">{category}</Label>
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="size">
                    <AccordionTrigger className="text-base font-semibold">Size</AccordionTrigger>
                    <AccordionContent>
                         <div className="flex flex-wrap gap-2">
                           {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                               <Button key={size} variant="outline" size="sm" className="w-12">{size}</Button>
                           ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="price">
                    <AccordionTrigger className="text-base font-semibold">Price</AccordionTrigger>
                    <AccordionContent>
                        <div className="p-2">
                            <Slider
                                defaultValue={[100, 500]}
                                max={1000}
                                step={10}
                                value={priceRange}
                                onValueChange={setPriceRange}
                                />
                            <div className="flex justify-between text-sm text-muted-foreground mt-3">
                                <span>${priceRange[0]}</span>
                                <span>${priceRange[1]}</span>
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
}

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    setProducts(allProducts);
  }, []);

  return (
    <main className="pt-32 pb-24 md:pt-40 md:pb-40 bg-background text-foreground overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Shop</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </motion.div>
        
        <div className="text-center my-12 md:my-20">
           <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl font-headline font-bold text-foreground"
          >
            The Collection
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-base text-muted-foreground max-w-2xl mx-auto"
          >
            Discover our curated selection of timeless pieces, modern essentials, and statement designs. Each item is crafted with meticulous attention to detail and a passion for conscious luxury.
          </motion.p>
        </div>

        <div className="sticky top-24 bg-background/80 backdrop-blur-sm z-10 py-4 mb-8 flex items-center justify-between border-b">
            <Button variant="outline" className="gap-2 md:hidden" onClick={() => setIsFilterOpen(true)}>
                <Filter className="h-4 w-4"/>
                <span>Filter</span>
            </Button>
            <div className="hidden md:block">
              <span className="text-sm text-muted-foreground">{products.length} products</span>
            </div>
            <Select defaultValue="featured">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <aside className="hidden md:block col-span-1">
                <div className="sticky top-40">
                    <h2 className="text-xl font-headline font-bold mb-4">Filters</h2>
                    <Filters />
                </div>
            </aside>

            <main className="col-span-1 md:col-span-3">
                <motion.div 
                    variants={galleryContainerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
                >
                <AnimatePresence>
                    {products.map((product) => (
                    <motion.div key={product.id} variants={galleryItemVariants}>
                        <ProductCard product={product} />
                    </motion.div>
                    ))}
                </AnimatePresence>
                </motion.div>
            </main>
        </div>
      </div>
      
       {/* Mobile Filter Sheet */}
       <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
        <SheetContent>
            <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
                <SheetDescription>Refine your search</SheetDescription>
            </SheetHeader>
            <div className="py-8">
                <Filters />
            </div>
             <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setIsFilterOpen(false)}>Clear</Button>
                <Button className="flex-1" onClick={() => setIsFilterOpen(false)}>Apply</Button>
             </div>
        </SheetContent>
       </Sheet>

    </main>
  );
}
