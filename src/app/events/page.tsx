
'use client';
import { useState } from 'react';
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
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AnimatePresence, motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  status: 'Upcoming' | 'Past';
  imageUrl: string;
  imageHint: string;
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

export default function EventsPage() {
    const eventImages = PlaceHolderImages.filter(p => p.id.startsWith('event-'));
    const pastEventGallery = PlaceHolderImages.filter(p => p.id.startsWith('gallery-'));
    const [selectedImage, setSelectedImage] = useState<ImagePlaceholder | null>(null);

    const events: Event[] = [
        {
            id: eventImages[0]?.id || 'event-1',
            title: "Summer Style Workshop",
            date: "June 15, 2024",
            time: "2:00 PM - 4:00 PM EST",
            location: "Virtual Event",
            status: "Upcoming",
            imageUrl: eventImages[1]?.imageUrl || '',
            imageHint: eventImages[1]?.imageHint || '',
            description: "Join us for a virtual workshop to master this season's key trends.",
        },
        {
            id: eventImages[1]?.id || 'event-2',
            title: "Meet the Designer: Aura Jewels",
            date: "July 20, 2024",
            time: "5:00 PM - 8:00 PM EST",
            location: "Our Flagship Store, Fashion City",
            status: "Upcoming",
            imageUrl: eventImages[2]?.imageUrl || '',
            imageHint: eventImages[2]?.imageHint || '',
            description: "An exclusive evening with the visionary behind Aura Jewels.",
        },
        {
            id: eventImages[2]?.id || 'event-3',
            title: "Spring Collection Launch",
            date: "April 30, 2024",
            time: "6:00 PM - 9:00 PM EST",
            location: "Our Flagship Store, Fashion City",
            status: "Past",
            imageUrl: eventImages[0]?.imageUrl || '',
            imageHint: eventImages[0]?.imageHint || '',
            description: "A look back at our celebrated Spring Collection debut.",
        },
    ];

    const upcomingEvents = events.filter(e => e.status === 'Upcoming');

  return (
    <main className="pt-20 bg-card/50">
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
              <BreadcrumbPage>Events</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="text-center my-8 md:my-16">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground">Argent Events</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Join us for exclusive collection launches, style workshops, and community gatherings.
          </p>
        </div>
        
        <Tabs defaultValue="gallery" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto h-12 p-2 rounded-full bg-card">
            <TabsTrigger value="gallery" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground h-full">Event Gallery</TabsTrigger>
            <TabsTrigger value="upcoming" className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground h-full">Upcoming Events</TabsTrigger>
          </TabsList>

          <TabsContent value="gallery" className="mt-12">
            <motion.div 
              variants={galleryContainerVariants}
              initial="hidden"
              animate="visible"
              className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
            >
              <AnimatePresence>
                {pastEventGallery.map((image) => (
                  <motion.div
                    key={image.id}
                    variants={galleryItemVariants}
                    layout
                    className="break-inside-avoid"
                    onClick={() => setSelectedImage(image)}
                  >
                    <div className="group relative overflow-hidden rounded-xl block shadow-lg cursor-pointer">
                      <img
                        src={image.imageUrl}
                        alt={image.description}
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint={image.imageHint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-0 left-0 p-6">
                          <p className="text-white font-bold text-lg drop-shadow-md capitalize">Fashion Event</p>
                          <p className="text-white/80 text-sm drop-shadow-md">{image.description}</p>
                      </div>
                      <motion.div 
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3, ease: "easeIn" }}
                        className="absolute inset-0 bg-white/10 flex items-center justify-center">
                        <span className="text-white font-semibold tracking-wider">View</span>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </TabsContent>
          <TabsContent value="upcoming" className="mt-12">
            <div className="space-y-12 max-w-4xl mx-auto">
                {upcomingEvents.map((event) => (
                    <Card key={event.id} className="grid grid-cols-1 md:grid-cols-3 overflow-hidden shadow-lg transition-shadow hover:shadow-2xl">
                        <div className="relative md:col-span-1 h-64 md:h-full">
                            <img
                                src={event.imageUrl}
                                alt={event.title}
                                className="object-cover w-full h-full"
                                data-ai-hint={event.imageHint}
                            />
                        </div>
                        <div className="md:col-span-2 p-8">
                            <Badge variant="default" className="mb-2">{event.status}</Badge>
                            <h2 className="text-3xl font-headline font-bold text-foreground">{event.title}</h2>
                            <p className="text-muted-foreground mt-2">{event.description}</p>
                            <div className="mt-6 space-y-3 text-sm text-foreground">
                                <div className="flex items-center gap-3">
                                    <Calendar className="w-5 h-5 text-primary" />
                                    <span>{event.date}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Clock className="w-5 h-5 text-primary" />
                                    <span>{event.time}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <MapPin className="w-5 h-5 text-primary" />
                                    <span>{event.location}</span>
                                </div>
                            </div>
                            <div className="mt-6">
                                <Button>RSVP Now</Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

       <Dialog open={!!selectedImage} onOpenChange={(isOpen) => !isOpen && setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 border-0">
          {selectedImage && (
            <div className="relative">
              <img
                src={selectedImage.imageUrl}
                alt={selectedImage.description}
                className="w-full h-auto object-contain rounded-lg"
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
