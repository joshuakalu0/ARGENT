
'use client';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from "next/link";
import { PlaceHolderImages, ImagePlaceholder } from "@/lib/placeholder-images";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { AnimatePresence, motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const brandsData = [
    {
        name: "Aura Jewels",
        slug: "aura-jewels",
        logo: "https://picsum.photos/seed/brand1/200/100",
        description: "Aura Jewels was born from a vision to create pieces that are not just accessories, but extensions of one's inner light. With a steadfast commitment to ethical sourcing and artisanal craftsmanship, each piece tells a story of timeless elegance and modern sophistication. We believe in the power of jewelry to capture moments and memories, making them eternal.",
        galleryPrefix: "brand-aura-"
    },
    {
        name: "Etherea Beauty",
        slug: "etherea-beauty",
        description: "Clean, conscious cosmetics that enhance your natural radiance. Etherea is dedicated to creating vegan and cruelty-free products that are as kind to your skin as they are to the planet. Our formulas are packed with skin-loving ingredients, designed to deliver a luminous, ethereal glow.",
        galleryPrefix: "product-"
    },
    {
        name: "Atelier Mode",
        slug: "atelier-mode",
        description: "At the heart of Atelier Mode is a deep respect for the planet. We create timeless apparel using sustainable fabrics and ethical production methods. Our designs blend classic silhouettes with contemporary details, offering a wardrobe that is both beautiful and mindful for the modern individual.",
        galleryPrefix: "lookbook-"
    },
    {
        name: "Nomad Leather",
        slug: "nomad-leather",
        description: "For the modern-day adventurer, Nomad Leather crafts artisanal goods that are built to last. Using traditional techniques and the finest vegetable-tanned leather, our products are designed to age beautifully, telling the story of your journeys and adventures for years to come.",
        galleryPrefix: "lifestyle-"
    },
    {
        name: "Verdant",
        slug: "verdant",
        description: "Verdant offers a holistic approach to skincare, nurturing both skin and soul with potent, organic ingredients. Our handcrafted formulas are designed to restore balance and vitality, connecting you with the healing power of nature through mindful daily rituals.",
        galleryPrefix: "product-"
    },
    {
        name: "Solstice Scents",
        slug: "solstice-scents",
        description: "Inspired by the fleeting, poetic moments in nature, Solstice Scents creates captivating fragrances that evoke memory and emotion. Each perfume is a carefully composed symphony of rare and precious essences, designed to transport you to another time and place.",
        galleryPrefix: "lookbook-"
    },
];

const galleryItemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        ease: [0.6, 0.01, 0.05, 0.95],
        duration: 0.6,
      },
    },
  };

export default function BrandDetailPage() {
    const params = useParams();
    const brandName = params.name as string;
    const brand = brandsData.find(b => b.slug === brandName);
    
    const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

    if (!brand) {
        // In a real app, you'd have a proper notFound() page
        return <div>Brand not found</div>;
    }

    const brandGallery = PlaceHolderImages.filter(img => img.id.startsWith(brand.galleryPrefix)).slice(0, 6);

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
                                <Link href="/brands">Our Brands</Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage>{brand.name}</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-8 md:mt-16">
                    <div className="lg:col-span-1">
                         <div className="sticky top-28">
                             <h1 className="text-4xl md:text-5xl font-headline font-bold text-foreground">{brand.name}</h1>
                             <p className="mt-4 text-muted-foreground leading-relaxed">
                                {brand.description}
                             </p>
                         </div>
                    </div>
                    <div className="lg:col-span-2">
                        <motion.div 
                            layout 
                            className="columns-1 sm:columns-2 gap-4 space-y-4"
                        >
                            <AnimatePresence>
                                {brandGallery.map((image) => (
                                <motion.div
                                    key={image.id}
                                    layout
                                    variants={galleryItemVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className="break-inside-avoid"
                                    onClick={() => setSelectedImage(image)}
                                >
                                    <div className="group relative overflow-hidden rounded-xl block shadow-lg cursor-pointer">
                                    <img
                                        src={image.imageUrl}
                                        alt={image.description}
                                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                                        data-ai-hint={image.imageHint}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                                     <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <span className="text-white font-semibold tracking-wider">View</span>
                                    </div>
                                    </div>
                                </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </div>
            </div>

            <Dialog open={!!selectedImage} onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}>
                <DialogContent className="max-w-4xl p-0 border-0">
                {selectedImage && (
                    <div className="relative">
                    <img
                        src={selectedImage.imageUrl}
                        alt={selectedImage.description}
                        className="w-full h-auto object-contain rounded-lg"
                        data-ai-hint={selectedImage.imageHint}
                    />
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                            <DialogHeader>
                                <DialogTitle className="text-white text-2xl font-headline">{selectedImage.description}</DialogTitle>
                            </DialogHeader>
                    </div>
                    </div>
                )}
                </DialogContent>
            </Dialog>
        </main>
    )
}
