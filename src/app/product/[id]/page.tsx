
'use client';
import { useState } from 'react';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useParams } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Star, Minus, Plus, Heart, ZoomIn } from "lucide-react";
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ProductCard, type Product } from '@/components/product-card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const allProducts: Omit<Product, 'href'>[] = PlaceHolderImages.filter(img => img.id.startsWith('product-') || img.id.startsWith('lookbook-')).map((img, index) => ({
    id: img.id,
    name: `Luxe Sheer Blouse ${index + 1}`,
    price: 100 + Math.floor(index / 3) * 50,
    images: PlaceHolderImages.slice(index, index + 4).map(i => ({ url: i.imageUrl, alt: i.description, hint: i.imageHint })),
    category: index % 3 === 0 ? 'Tops' : index % 3 === 1 ? 'Dresses' : 'Accessories',
    sizes: ['XS', 'S', 'M', 'L', 'XL'].slice(index % 5, (index % 5) + 3),
    colors: ['White', 'Black', 'Blush'].slice(index % 3, (index % 3)+1),
}));


export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  const { addToCart } = useCart();
  const { toast } = useToast();

  const productData = allProducts.find(p => p.id === productId);
  
  if (!productData) {
    // In a real app, you'd have a proper notFound() page
    return <div>Product not found</div>;
  }

  const [activeImage, setActiveImage] = useState(productData.images[0]);

  const product: Product = {
      ...productData,
      href: `/product/${productData.id}`,
      imageUrl: productData.images[0].url,
      imageHint: productData.images[0].hint,
  }

  const relatedProducts: Product[] = allProducts
    .filter(p => p.id !== product.id)
    .slice(0,4)
    .map(p => ({
        ...p, 
        href: `/product/${p.id}`,
        imageUrl: p.images[0].url,
        imageHint: p.images[0].hint
    }));

  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => Math.max(1, q - 1));

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
        toast({
            title: "Selection required",
            description: "Please select a size and color.",
            variant: "destructive",
        })
        return;
    }
    addToCart(product, quantity, selectedSize, selectedColor);
    toast({
        title: "Added to cart",
        description: `${product.name} has been added to your cart.`,
    })
  }

  return (
    <main className="pt-20">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/shop">Shop</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{product.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="grid md:grid-cols-2 gap-12 mt-8">
          <div className="flex flex-col gap-4">
             <div className="flex-1 relative group">
               <div className="aspect-square w-full overflow-hidden rounded-lg shadow-lg">
                <img
                    src={activeImage.url}
                    alt={activeImage.alt}
                    className="w-full h-full object-cover object-center"
                    data-ai-hint={activeImage.hint}
                />
                </div>
                <div 
                    className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                    onClick={() => setIsZoomOpen(true)}
                >
                    <ZoomIn className="h-12 w-12 text-white" />
                </div>
             </div>
             <div className="flex gap-3 justify-center">
                 {product.images.map((image, index) => (
                    <div 
                        key={index}
                        className={cn(
                            "aspect-square w-20 overflow-hidden rounded-md shadow-sm cursor-pointer border-2 transition-colors",
                            activeImage.url === image.url ? 'border-primary' : 'border-transparent hover:border-primary/50'
                        )}
                        onClick={() => setActiveImage(image)}
                    >
                         <img
                            src={image.url}
                            alt={image.alt}
                            className="w-full h-full object-cover object-center"
                            data-ai-hint={image.hint}
                         />
                    </div>
                 ))}
             </div>
          </div>
          
          <div>
            <h1 className="text-3xl md:text-4xl font-headline font-bold">{product.name}</h1>
            <div className="mt-4 flex items-center gap-4">
                <p className="text-2xl font-semibold">${product.price.toFixed(2)}</p>
                <div className="flex items-center gap-1">
                    {[...Array(5)].map((_,i) => (
                        <Star key={i} className={`h-5 w-5 ${i < 4 ? 'text-primary fill-primary' : 'text-muted-foreground/50'}`} />
                    ))}
                    <span className="text-sm text-muted-foreground ml-2">(12 reviews)</span>
                </div>
            </div>
            
            <p className="mt-4 text-muted-foreground leading-relaxed">
                A timeless piece for the modern wardrobe. This sheer blouse, crafted from the finest silk chiffon, offers a delicate and airy feel. Its relaxed fit and classic button-front design make it a versatile staple for any occasion.
            </p>

            <Separator className="my-8" />
            
            <div className="space-y-6">
                <div>
                    <h3 className="text-sm font-semibold text-muted-foreground mb-2">Color</h3>
                     <RadioGroup onValueChange={setSelectedColor} defaultValue={selectedColor} className="flex items-center gap-2">
                        {product.colors?.map(color => (
                            <Label key={color} htmlFor={`color-${color}`} className="relative cursor-pointer">
                                <RadioGroupItem value={color} id={`color-${color}`} className="sr-only" />
                                <div className={`h-8 w-8 rounded-full border-2 ${selectedColor === color ? 'border-primary ring-2 ring-primary/50' : 'border-transparent'}`} style={{ backgroundColor: color.toLowerCase() === 'blush' ? '#FEC5BB' : color.toLowerCase() }}></div>
                            </Label>
                        ))}
                    </RadioGroup>
                </div>
                 <div>
                    <h3 className="text-sm font-semibold text-muted-foreground mb-2">Size</h3>
                    <div className="flex flex-wrap gap-2">
                       {product.sizes?.map(size => (
                           <Button 
                                key={size}
                                variant={selectedSize === size ? 'default' : 'outline'}
                                size="sm" 
                                className="w-12"
                                onClick={() => setSelectedSize(size)}
                            >{size}</Button>
                       ))}
                    </div>
                </div>
                <div>
                    <h3 className="text-sm font-semibold text-muted-foreground mb-2">Quantity</h3>
                    <div className="flex items-center border rounded-md w-fit">
                        <Button variant="ghost" size="icon" onClick={decrementQuantity}><Minus className="h-4 w-4" /></Button>
                        <span className="w-12 text-center">{quantity}</span>
                        <Button variant="ghost" size="icon" onClick={incrementQuantity}><Plus className="h-4 w-4" /></Button>
                    </div>
                </div>
            </div>
            
            <div className="mt-8 flex items-center gap-4">
                <Button size="lg" className="flex-1" onClick={handleAddToCart}>Add to Bag</Button>
                <Button variant="outline" size="icon" className="h-12 w-12"><Heart className="h-6 w-6" /></Button>
            </div>

            <Accordion type="single" collapsible className="w-full mt-8">
              <AccordionItem value="item-1">
                <AccordionTrigger>Description</AccordionTrigger>
                <AccordionContent>
                  Crafted from 100% silk chiffon, this blouse features a classic collar, button-front closure, and single-button cuffs. The sheer fabric is lightweight and breathable, perfect for layering.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Sizing & Fit</AccordionTrigger>
                <AccordionContent>
                  Fits true to size with a relaxed silhouette. Model is 5'9" and wearing a size S. For a more fitted look, consider sizing down.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Shipping & Returns</AccordionTrigger>
                <AccordionContent>
                  Enjoy free standard shipping on all orders. We accept returns within 30 days for a full refund.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
        
        <Separator className="my-16" />

        <div>
            <h2 className="text-2xl md:text-3xl font-headline font-bold text-center mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
                {relatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>

      </div>
      <Dialog open={isZoomOpen} onOpenChange={setIsZoomOpen}>
          <DialogContent className="max-w-4xl w-full p-0 border-0 bg-transparent">
              <img
                src={activeImage.url}
                alt={activeImage.alt}
                className="w-full h-auto object-contain rounded-lg"
              />
          </DialogContent>
      </Dialog>
    </main>
  );
}
