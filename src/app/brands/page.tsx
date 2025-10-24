
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Card } from "@/components/ui/card";

const brands = [
    {
        name: "Aura Jewels",
        slug: "aura-jewels",
        logo: "https://picsum.photos/seed/brand1/200/100",
        description: "Exquisite handcrafted jewelry for the modern muse.",
        imageHint: "jewelry logo"
    },
    {
        name: "Etherea Beauty",
        slug: "etherea-beauty",
        logo: "https://picsum.photos/seed/brand2/200/100",
        description: "Clean, conscious cosmetics that enhance your natural radiance.",
        imageHint: "beauty logo"
    },
    {
        name: "Atelier Mode",
        slug: "atelier-mode",
        logo: "https://picsum.photos/seed/brand3/200/100",
        description: "Timeless apparel with a focus on sustainable fabrics.",
        imageHint: "fashion logo"
    },
    {
        name: "Nomad Leather",
        slug: "nomad-leather",
        logo: "https://picsum.photos/seed/brand4/200/100",
        description: "Artisanal leather goods designed for a life of adventure.",
        imageHint: "leather logo"
    },
    {
        name: "Verdant",
        slug: "verdant",
        logo: "https://picsum.photos/seed/brand5/200/100",
        description: "Organic skincare that nurtures both skin and soul.",
        imageHint: "skincare logo"
    },
    {
        name: "Solstice Scents",
        slug: "solstice-scents",
        logo: "https://picsum.photos/seed/brand6/200/100",
        description: "Captivating fragrances inspired by nature's moments.",
        imageHint: "perfume logo"
    },
];

export default function BrandsPage() {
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
              <BreadcrumbPage>Our Brands</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="text-center my-8 md:my-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground">Our Partners in Style</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            We collaborate with visionary brands that share our commitment to quality, craftsmanship, and ethical practices.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {brands.map((brand) => (
              <Link key={brand.slug} href={`/brands/${brand.slug}`} className="group block">
                <Card className="p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 h-full">
                    <img
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                        className="object-contain h-24 w-48 mb-4"
                        data-ai-hint={brand.imageHint}
                    />
                    <h2 className="font-headline text-2xl font-semibold text-foreground">{brand.name}</h2>
                    <p className="text-muted-foreground mt-2 text-sm flex-grow">{brand.description}</p>
                    <div className="mt-4 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        Explore {brand.name} &rarr;
                    </div>
                </Card>
              </Link>
            ))}
        </div>
      </div>
    </main>
  );
}
