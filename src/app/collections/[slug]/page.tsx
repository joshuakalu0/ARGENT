
'use client';
import { useState, useEffect } from 'react';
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

const collectionsData = [
    { name: "The Atelier of Dreams", slug: "atelier-of-dreams", description: "A dreamlike collection where fantasy meets haute couture.", galleryPrefix: "lookbook-" },
    { name: "The Nymph", slug: "the-nymph", description: "Ethereal designs inspired by the graceful spirits of nature.", galleryPrefix: "lifestyle-" },
    { name: "The New Look", slug: "the-new-look", description: "A modern reinterpretation of classic silhouettes and timeless elegance.", galleryPrefix: "product-" },
    { name: "Feminity", slug: "feminity", description: "Celebrating the power and grace of the modern woman.", galleryPrefix: "gallery-" },
    { name: "Miracle", slug: "miracle", description: "Extraordinary pieces that capture a sense of wonder.", galleryPrefix: "brand-aura-" },
    { name: "Iconic", slug: "iconic", description: "Unforgettable designs that define an era of style.", galleryPrefix: "event-" },
    { name: "Crème de la crème", slug: "creme-de-la-creme", description: "The very best of Argent. A curated selection of our finest work.", galleryPrefix: "hero-" },
];

const galleryItemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        ease: [0.22, 1, 0.36, 1],
        duration: 0.6,
      },
    },
  };

export default function CollectionDetailPage() {
    const params = useParams();
    const collectionSlug = params.slug as string;
    const collection = collectionsData.find(c => c.slug === collectionSlug);
    
    const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

    if (!collection) {
        // In a real app, you'd have a proper notFound() page
        return <div>Collection not found</div>;
    }

    const collectionGallery = PlaceHolderImages.filter(img => img.id.startsWith(collection.galleryPrefix));

    return (
        <main className="pt-32 pb-24 md:pt-48 md:pb-40 bg-background text-foreground overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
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
                                <Link href="/collections">Collections</Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage>{collection.name}</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
                
                 <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    className="text-center my-16 md:my-24"
                >
                    <h1 className="text-5xl md:text-7xl font-headline font-bold text-foreground">{collection.name}</h1>
                    <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                        {collection.description}
                    </p>
                </motion.div>

                <motion.div 
                    layout 
                    className="columns-1 sm:columns-2 gap-4 space-y-4"
                >
                    <AnimatePresence>
                        {collectionGallery.map((image) => (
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
                            <div className="group relative overflow-hidden rounded-md block shadow-lg cursor-pointer">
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

            <Dialog open={!!selectedImage} onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}>
                <DialogContent className="max-w-4xl p-0 border-0 bg-transparent">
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
