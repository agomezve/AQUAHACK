import { resources } from '@/lib/data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ResourcesPage() {
  const heroImage = PlaceHolderImages[0];

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card className="overflow-hidden">
        {heroImage && (
             <div className="relative h-48 w-full">
             <Image
               src={heroImage.imageUrl}
               alt={heroImage.description}
               data-ai-hint={heroImage.imageHint}
               fill
               className="object-cover"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
             <div className="absolute bottom-0 left-0 p-6">
                <h1 className="text-3xl font-bold text-white">Water Safety Guide</h1>
                <p className="text-gray-200">Your guide to identifying and preventing water contamination.</p>
             </div>
           </div>
        )}
       
        <div className="p-6">
          <h2 className="mb-4 text-2xl font-semibold text-primary">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {resources.map((resource) => (
              <AccordionItem value={resource.id} key={resource.id}>
                <AccordionTrigger className="text-left font-medium">
                  {resource.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {resource.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Card>
    </div>
  );
}
