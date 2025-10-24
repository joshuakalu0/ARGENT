
'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const collections = [
  { name: "The Atelier of Dreams", slug: "atelier-of-dreams", imageId: "hero-1" },
  { name: "The Nymph", slug: "the-nymph", imageId: "lookbook-4" },
  { name: "The New Look", slug: "the-new-look", imageId: "lookbook-1" },
  { name: "Feminity", slug: "feminity", imageId: "lifestyle-1" },
  { name: "Miracle", slug: "miracle", imageId: "product-2" },
  { name: "Iconic", slug: "iconic", imageId: "brand-aura-2" },
  { name: "Crème de la crème", slug: "creme-de-la-creme", imageId: "gallery-1" },
];

const Ripple = ({ x, y, onComplete }: { x: number, y: number, onComplete: () => void }) => (
  <motion.div
    className="absolute rounded-full bg-white/30"
    initial={{ left: x, top: y, x: '-50%', y: '-50%', width: 0, height: 0, opacity: 1 }}
    animate={{ width: 2000, height: 2000, opacity: 0 }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    onAnimationComplete={onComplete}
  />
);

export default function CollectionsPage() {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  const [ripple, setRipple] = useState<{ x: number, y: number, href: string } | null>(null);

  const sectionHeight = isClient ? `${collections.length * 150}vh` : '100vh';

  const collectionIndex = useTransform(scrollYProgress, (pos) => {
    const numSections = collections.length;
    return Math.min(numSections - 1, Math.floor(pos * numSections));
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    return collectionIndex.onChange((latest) => {
      setActiveIndex(latest);
    });
  }, [collectionIndex]);

  const activeCollection = collections[activeIndex];
  const activeImage = PlaceHolderImages.find(p => p.id === activeCollection.imageId);

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const href = `/collections/${activeCollection.slug}`;
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({ x: e.clientX - rect.left, y: e.clientY - rect.top, href });
  };
  
  const handleTextClick = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    if (!targetRef.current) return;
    const numSections = collections.length;
    const targetProgress = index / (numSections - 1);
    const scrollTarget = targetProgress * (targetRef.current.scrollHeight - window.innerHeight);

    window.scrollTo({
        top: scrollTarget,
        behavior: 'smooth'
    })
  }

  const handleRippleComplete = () => {
    if (ripple) {
      router.push(ripple.href);
    }
  };
  
  return (
    <div ref={targetRef} style={{ height: sectionHeight }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden grid grid-cols-12">
        <div 
          className="absolute inset-0 z-0 col-span-12" 
          onClick={handleImageClick}
          style={{ cursor: 'pointer' }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCollection.slug}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              {activeImage && (
                <img
                  src={activeImage.imageUrl}
                  alt={activeImage.description}
                  className="object-cover w-full h-full"
                  data-ai-hint={activeImage.imageHint}
                />
              )}
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/30"></div>
          
          <AnimatePresence>
            {ripple && <Ripple x={ripple.x} y={ripple.y} onComplete={handleRippleComplete} />}
          </AnimatePresence>
        </div>

        <div className="col-span-3 flex flex-col justify-center items-start p-12 z-20 pointer-events-none">
          <ul className="space-y-3 pointer-events-auto">
            {collections.map((collection, index) => (
              <li key={collection.slug}>
                <a
                  href={`/collections/${collection.slug}`}
                  onClick={(e) => handleTextClick(e, index)}
                  className={cn(
                    "text-sm text-white/70 transition-all duration-300 hover:text-white cursor-pointer",
                    activeIndex === index ? "text-white font-semibold" : ""
                  )}
                >
                  {collection.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="col-span-9 relative h-full flex flex-col items-center justify-center text-center z-10 pointer-events-none">
          <p className="text-white/80">Collection</p>
          <motion.h1 
            key={activeCollection.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="text-6xl md:text-8xl font-headline text-white drop-shadow-lg mt-4"
          >
            {activeCollection.name}
          </motion.h1>
        </div>
      </div>
    </div>
  );
}
