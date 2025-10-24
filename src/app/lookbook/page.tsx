
'use client';
import { useState } from 'react';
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
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

type Image = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  category: string;
};

const galleryContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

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


export default function LookbookPage() {
  const lookbookImages: Image[] = PlaceHolderImages.filter(img => img.id.startsWith('lookbook-') || img.id.startsWith('lifestyle-') || img.id.startsWith('product-')).map(img => ({
      ...img,
      category: img.id.split('-')[0]
  }));

  const [selectedImage, setSelectedImage] = useState<Image | null>(null);

  return (
    <main className="pt-24 bg-background">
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
              <BreadcrumbPage>Lookbook</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="text-center my-16 md:my-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-headline font-bold text-foreground"
          >
            The Lookbook
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            A curated gallery of style and inspiration. Discover the moments that define Argent.
          </motion.p>
        </div>
        
        <motion.div 
            layout 
            className="columns-1 sm:columns-2 gap-4 space-y-4"
        >
            <AnimatePresence>
                {lookbookImages.map((image) => (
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
  );
}
