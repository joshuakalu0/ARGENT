
'use client';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { AnimatedText } from '@/components/animated-text';
import { Button } from '@/components/ui/button';

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-1');
  const featureImage1 = PlaceHolderImages.find((p) => p.id === 'lookbook-1');
  const featureImage2 = PlaceHolderImages.find((p) => p.id === 'lookbook-4');
  const fullWidthImage = PlaceHolderImages.find((p) => p.id === 'lifestyle-1');
  const collectionImages = [
    PlaceHolderImages.find((p) => p.id === 'product-1'),
    PlaceHolderImages.find((p) => p.id === 'product-2'),
    PlaceHolderImages.find((p) => p.id === 'product-3'),
  ]
  const philosophyImage = PlaceHolderImages.find((p) => p.id === 'brand-aura-4');


  return (
    <div className="pt-24 overflow-x-hidden">
      <section className="h-[calc(100vh-6rem)] w-full flex flex-col items-center justify-center text-center relative">
        <div className="absolute top-0 left-0 w-full h-full">
          {heroImage && (
            <motion.div
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full"
            >
              <img
                src={heroImage.imageUrl}
                alt={heroImage.description}
                className="object-cover w-full h-full"
                data-ai-hint={heroImage.imageHint}
              />
            </motion.div>
          )}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center">
           <AnimatedText
            as="h1"
            className="text-6xl md:text-8xl lg:text-9xl font-headline text-white drop-shadow-lg"
            text="Elegance Redefined"
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-4 text-white/90 max-w-xl text-base md:text-lg"
          >
            Timeless pieces for the modern soul. Discover a world where craftsmanship meets conscious luxury.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-8"
          >
            <Button asChild size="lg">
              <Link href="/shop" className="group text-lg font-medium inline-flex items-center gap-2">
                Discover the Collection
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div className="md:order-last">
              {featureImage1 && (
                <div className="relative aspect-[3/4] shadow-2xl rounded-md overflow-hidden">
                  <img
                    src={featureImage1.imageUrl}
                    alt={featureImage1.description}
                    className="object-cover w-full h-full"
                    data-ai-hint={featureImage1.imageHint}
                  />
                </div>
              )}
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-4xl md:text-6xl font-headline">The Art of Style</h2>
              <p className="mt-4 max-w-md text-muted-foreground text-lg leading-relaxed mx-auto md:mx-0">
                Our philosophy is simple: create timeless pieces that empower self-expression. Each design is a blend of classic silhouettes and modern sensibilities.
              </p>
              <Button asChild variant="link" className="group mt-8 text-foreground text-lg font-medium inline-flex items-center gap-2 px-0">
                <Link href="/lookbook">
                  Explore The Lookbook
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      
       {fullWidthImage && (
        <section className="h-[80vh] w-full relative">
            <img
                src={fullWidthImage.imageUrl}
                alt={fullWidthImage.description}
                className="object-cover w-full h-full"
                data-ai-hint={fullWidthImage.imageHint}
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                 <motion.h3
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.8 }}
                    variants={fadeIn}
                    className="text-4xl md:text-5xl text-white font-headline text-center max-w-3xl px-4 drop-shadow-md"
                 >
                    {fullWidthImage.description}
                </motion.h3>
            </div>
        </section>
       )}

      <section className="py-24 md:py-32 bg-card/50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeIn}
            className="text-center"
          >
            <h2 className="text-4xl md:text-6xl font-headline">Featured Collections</h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-lg">
              Explore our curated selections, each telling a unique story of elegance and artistry.
            </p>
          </motion.div>

          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeIn}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          >
            {collectionImages.map((image, index) => image && (
              <motion.div key={image.id} variants={fadeIn}>
                <Link href="/collections" className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-md shadow-lg">
                    <img
                      src={image.imageUrl}
                      alt={image.description}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                      data-ai-hint={image.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-6">
                      <h3 className="text-2xl font-headline text-white">Collection 0{index + 1}</h3>
                      <p className="text-white/80 text-sm mt-1">{image.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div>
              {philosophyImage && (
                <div className="relative aspect-[4/3] shadow-2xl rounded-md overflow-hidden">
                  <img
                    src={philosophyImage.imageUrl}
                    alt={philosophyImage.description}
                    className="object-cover w-full h-full"
                    data-ai-hint={philosophyImage.imageHint}
                  />
                </div>
              )}
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-4xl md:text-6xl font-headline">Conscious Luxury</h2>
              <p className="mt-4 max-w-md text-muted-foreground text-lg leading-relaxed mx-auto md:mx-0">
                We are committed to ethical practices, from sourcing sustainable materials to our cruelty-free promise. Beauty that feels as good as it looks.
              </p>
              <Button asChild variant="link" className="group mt-8 text-foreground text-lg font-medium inline-flex items-center gap-2 px-0">
                <Link href="/about">
                  Our Philosophy
                  <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
