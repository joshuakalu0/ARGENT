'use client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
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
              <BreadcrumbPage>Contact</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="text-center my-8">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-foreground">
            Get In Touch
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We're here to help! Whether you have a question about our products, need a style consultation, or just want to share some feedback, we'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
            <div className="space-y-8">
                <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                        <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold font-headline">Email Us</h3>
                        <p className="text-muted-foreground">For customer service, inquiries, and support.</p>
                        <a href="mailto:hello@luxeand.co" className="text-primary hover:underline">hello@luxeand.co</a>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                     <div className="flex-shrink-0 mt-1">
                        <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold font-headline">Call Us</h3>
                        <p className="text-muted-foreground">Our style experts are available Monday - Friday, 9am - 5pm EST.</p>
                        <a href="tel:+1234567890" className="text-primary hover:underline">+1 (234) 567-890</a>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                     <div className="flex-shrink-0 mt-1">
                        <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold font-headline">Visit Us</h3>
                        <p className="text-muted-foreground">123 Style Avenue, Fashion City, 10001</p>
                        <a href="#" className="text-primary hover:underline">Get Directions</a>
                    </div>
                </div>
            </div>
             <Card className="shadow-lg">
                <CardContent className="p-8">
                  <form className="space-y-4">
                    <h3 className="font-headline text-xl font-semibold">Send a Message</h3>
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-muted-foreground">Name</label>
                      <Input id="name" type="text" placeholder="Your Name" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-muted-foreground">Email</label>
                      <Input id="email" type="email" placeholder="Your Email" />
                    </div>
                     <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium text-muted-foreground">Message</label>
                      <Textarea id="message" placeholder="How can we help?" rows={5} />
                    </div>
                    <Button type="submit" className="w-full" size="lg">Send Message</Button>
                  </form>
                </CardContent>
            </Card>
        </div>
      </div>
    </main>
  );
}
