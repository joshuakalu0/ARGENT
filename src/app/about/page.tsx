
'use client';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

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

const Section = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <motion.section
    initial="initial"
    whileInView="animate"
    viewport={{ once: true, amount: 0.2 }}
    variants={fadeIn}
    className={className}
  >
    {children}
  </motion.section>
);

export default function AboutPage() {
  const image1 = PlaceHolderImages.find((p) => p.id === 'lookbook-4');
  const image2 = PlaceHolderImages.find((p) => p.id === 'brand-aura-4');
  const image3 = PlaceHolderImages.find((p) => p.id === 'lifestyle-2');
  const image4 = PlaceHolderImages.find((p) => p.id === 'gallery-1');
  const image5 = PlaceHolderImages.find((p) => p.id === 'brand-aura-2');
  const image6 = PlaceHolderImages.find((p) => p.id === 'product-6');
  const image7 = PlaceHolderImages.find((p) => p.id === 'gallery-6');
  const image8 = PlaceHolderImages.find((p) => p.id === 'product-2');

  return (
    <div className="pt-32 pb-24 md:pt-48 md:pb-40 bg-background text-foreground overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* --- Section 1 --- */}
        <Section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center mb-24 md:mb-48">
          <div className="md:col-span-5">
            <h1 className="font-headline text-5xl md:text-7xl leading-none">
              ARGENT IS A
              <br />
              BRAND OF
              <br />
              DESIGNER
              <br />
              PIECES
            </h1>
          </div>
          <div className="md:col-span-7 relative h-[60vh] md:h-[80vh]">
            {image1 && (
                <motion.div 
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1]}}
                    className="w-full h-full"
                >
                    <img
                        src={image1.imageUrl}
                        alt="Designer working"
                        className="object-cover w-full h-full"
                        data-ai-hint="designer fashion"
                    />
                </motion.div>
            )}
          </div>
        </Section>

        {/* --- Section 2 --- */}
        <Section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start mb-24 md:mb-48">
            <div className="md:col-span-7 relative h-[70vh]">
                 {image2 && (
                    <img
                        src={image2.imageUrl}
                        alt="Team meeting in a studio"
                        className="object-cover w-full h-full"
                        data-ai-hint="team studio"
                    />
                )}
            </div>
            <div className="md:col-span-5 md:pt-16">
                 <h2 className="font-headline text-4xl md:text-5xl leading-none mb-6">A FAMILY BUSINESS</h2>
                 <div className="space-y-6 text-muted-foreground text-sm max-w-md leading-relaxed">
                    <p>Founded on a shared passion for artistry and a commitment to quality, Argent began as a family dream. We believe that the most beautiful things are created with love, dedication, and a personal touch.</p>
                    <p>Every piece in our collection carries a piece of our story, a testament to the hands and hearts that crafted it. We are a small team, but our vision is grand: to bring timeless elegance into the modern world.</p>
                 </div>
                 <h3 className="font-headline text-3xl md:text-4xl mt-12">TWO MORE LINES APPEARED LATER...</h3>
            </div>
        </Section>
        
        {/* --- Section 3 --- */}
        <Section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-end mb-24 md:mb-48">
            <div className="md:col-span-5">
                 <h2 className="font-headline text-4xl md:text-5xl leading-none mb-6">PASSIONATE ABOUT HER WORK</h2>
                 <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">Our lead designer pours her soul into every sketch, every fabric choice, and every final stitch. Her persistence and energetic spirit are the driving forces behind our brand's innovation and style.</p>
                 <h3 className="font-headline text-3xl md:text-4xl mt-12">PERSISTENT &amp; ENERGETIC</h3>
            </div>
             <div className="md:col-span-7 grid grid-cols-2 gap-4">
                 <div className="relative h-96">
                    {image3 && <img src={image3.imageUrl} alt="Designer at work" className="object-cover w-full h-full" data-ai-hint="designer lifestyle" />}
                 </div>
                 <div className="relative h-96 mt-16">
                    {image4 && <img src={image4.imageUrl} alt="Studio detail" className="object-cover w-full h-full" data-ai-hint="fashion studio" />}
                 </div>
            </div>
        </Section>

        {/* --- Section 4 --- */}
        <Section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center mb-24 md:mb-48">
            <div className="md:col-span-5 relative h-[60vh] md:h-[80vh]">
                 {image5 && (
                    <img
                        src={image5.imageUrl}
                        alt="A modern bridal accessory"
                        className="object-cover w-full h-full"
                        data-ai-hint="bridal accessory"
                    />
                )}
            </div>
             <div className="md:col-span-7 md:pl-12">
                 <h2 className="font-headline text-4xl md:text-5xl leading-none">THE MODERN BRIDE AS SEEN BY ARGENT</h2>
                 <p className="text-muted-foreground text-sm max-w-md mt-6 leading-relaxed">She is confident, graceful, and unapologetically herself. Our bridal collection is for the woman who honors tradition but is not bound by it. She writes her own love story, and her style is a reflection of her unique spirit.</p>
            </div>
        </Section>

        {/* --- Section 5 --- */}
        <Section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center mb-24 md:mb-48">
            <div className="md:col-span-5">
                <h2 className="font-headline text-4xl md:text-5xl leading-none">THE WEDDING DRESS FROM ARGENT</h2>
                <h3 className="font-headline text-3xl md:text-4xl mt-12">IS ABOUT VARIETY</h3>
            </div>
             <div className="md:col-span-7 grid grid-cols-3 gap-4">
                 <div className="relative h-80">
                     {image6 && <img src={image6.imageUrl} alt="Wedding dress detail" className="object-cover w-full h-full" data-ai-hint="wedding dress" />}
                 </div>
                 <div className="relative h-80 mt-12">
                     {image7 && <img src={image7.imageUrl} alt="Mannequin with dress" className="object-cover w-full h-full" data-ai-hint="fashion mannequin" />}
                 </div>
                 <div className="relative h-80">
                     {image8 && <img src={image8.imageUrl} alt="Multiple dresses" className="object-cover w-full h-full" data-ai-hint="dress collection" />}
                 </div>
            </div>
        </Section>

        {/* --- Section 6 --- */}
        <Section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            <div className="md:col-span-6">
                <h2 className="font-headline text-4xl md:text-5xl leading-none">UNPREDICTABILITY AND STYLE. THE BRAND IS RESPONSIBLE FOR</h2>
            </div>
            <div className="md:col-span-6 relative h-96">
                {image3 && (
                     <img
                        src={image3.imageUrl}
                        alt="Styling tools and fabric"
                        className="object-cover w-full h-full"
                        data-ai-hint="fashion tools"
                    />
                )}
            </div>
        </Section>
      </div>
    </div>
  );
}
