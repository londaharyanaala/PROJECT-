import { events, type CollegeEvent } from "@/lib/data";
import { shouldDisplayPrice, type EventPriceClassifierOutput } from "@/ai/flows/event-price-classifier";
import { EventCard } from "@/components/event-card";

interface EventWithPriceInfo extends CollegeEvent {
  priceInfo: EventPriceClassifierOutput;
}

async function getEventsWithPriceInfo(): Promise<EventWithPriceInfo[]> {
  const eventsWithPriceInfo: EventWithPriceInfo[] = [];
  for (const event of events) {
    try {
      const priceInfo = await shouldDisplayPrice({
        category: event.category,
        popularity: event.popularity,
      });
      eventsWithPriceInfo.push({ ...event, priceInfo });
    } catch (error) {
      console.error(`Failed to get price info for event: ${event.title}`, error);
      // If the API fails, fallback to a default behavior
      eventsWithPriceInfo.push({
        ...event,
        priceInfo: {
          displayPrice: event.price > 0,
          reason: "Price display could not be determined at this time.",
        },
      });
    }
  }
  return eventsWithPriceInfo;
}

export default async function EventsSection() {
  const eventsWithPriceInfo = await getEventsWithPriceInfo();

  return (
    <section id="events" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">
            Upcoming Events
          </h2>
          <p className="text-lg text-muted-foreground mt-4">
            Stay updated with the latest workshops, concerts, and conferences happening on campus.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {eventsWithPriceInfo.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
