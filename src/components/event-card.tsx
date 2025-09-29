import Image from "next/image";
import { format } from "date-fns";
import type { CollegeEvent } from "@/lib/data";
import type { EventPriceClassifierOutput } from "@/ai/flows/event-price-classifier";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, MapPinIcon, TicketIcon, InfoIcon } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface EventCardProps {
  event: CollegeEvent & { priceInfo: EventPriceClassifierOutput };
}

export function EventCard({ event }: EventCardProps) {
  const { title, date, location, description, category, price, registrationLink, priceInfo } = event;
  const eventImage = PlaceHolderImages.find((p) => p.id === event.image);

  return (
    <Card className="flex flex-col md:flex-row overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1">
      <div className="md:w-2/5 relative">
        {eventImage && (
          <Image
            src={eventImage.imageUrl}
            alt={title}
            width={600}
            height={400}
            className="object-cover w-full h-full"
            data-ai-hint={eventImage.imageHint}
          />
        )}
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="capitalize">{category}</Badge>
        </div>
      </div>
      <div className="md:w-3/5 flex flex-col">
        <CardHeader>
          <CardTitle className="text-xl font-bold">{title}</CardTitle>
          <CardDescription className="pt-2">{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow space-y-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <CalendarIcon className="h-4 w-4" />
            <span>{format(new Date(date), "MMMM d, yyyy")}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPinIcon className="h-4 w-4" />
            <span>{location}</span>
          </div>
          {priceInfo.displayPrice && (
            <div className="flex items-center gap-2 text-primary font-semibold">
              <TicketIcon className="h-4 w-4" />
              <span>${price.toFixed(2)}</span>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-between items-center">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-muted-foreground">
                    <InfoIcon className="h-4 w-4"/>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{priceInfo.reason}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <Button asChild className="btn-liquid">
                <a href={registrationLink}>Register Now</a>
            </Button>
        </CardFooter>
      </div>
    </Card>
  );
}
