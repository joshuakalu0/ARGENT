
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

export default function LifestylePage() {
    const lifestyleImages = PlaceHolderImages.filter(p => p.id.startsWith('lifestyle-'));
    const heroImage = lifestyleImages[0];
    const featuredArticles = lifestyleImages.slice(1, 4);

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
                    <BreadcrumbPage>Lifestyle</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
                </Breadcrumb>
                <div className="text-center my-8 md:my-16">
                    <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground">The Luxe Life</h1>
                    <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                        More than just style—it's a way of being. Explore stories, tips, and inspiration for a life lived beautifully and intentionally.
                    </p>
                </div>

                {heroImage && (
                    <div className="relative rounded-xl overflow-hidden shadow-2xl mb-16 h-[50vh]">
                        <img
                            src={heroImage.imageUrl}
                            alt={heroImage.description}
                            className="object-cover w-full h-full"
                            data-ai-hint={heroImage.imageHint}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white">
                            <span className="text-sm font-bold uppercase tracking-widest">Featured Story</span>
                            <h2 className="text-3xl md:text-4xl font-headline font-bold mt-2 max-w-2xl">{heroImage.description}</h2>
                            <Button asChild className="mt-4">
                                <Link href="#">Read More</Link>
                            </Button>
                        </div>
                    </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {featuredArticles.map(article => (
                        <div key={article.id} className="group flex flex-col">
                            <div className="overflow-hidden rounded-lg shadow-lg mb-4">
                                <img
                                    src={article.imageUrl}
                                    alt={article.description}
                                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                                    data-ai-hint={article.imageHint}
                                />
                            </div>
                            <h3 className="font-headline text-xl font-semibold text-foreground group-hover:text-primary transition-colors">{article.description}</h3>
                            <p className="text-muted-foreground text-sm mt-1">Discover tips and tricks for a more stylish life.</p>
                             <Link href="#" className="text-primary font-semibold text-sm mt-2 self-start">Read Story &rarr;</Link>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
