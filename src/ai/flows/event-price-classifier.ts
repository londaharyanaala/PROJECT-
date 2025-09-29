'use server';

/**
 * @fileOverview This file defines a Genkit flow for classifying whether the price
 * of an event should be displayed based on its category and popularity.
 *
 * - shouldDisplayPrice - Determines if the price should be displayed.
 * - EventPriceClassifierInput - Input type for the shouldDisplayPrice function.
 * - EventPriceClassifierOutput - Output type for the shouldDisplayPrice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EventPriceClassifierInputSchema = z.object({
  category: z
    .string()
    .describe('The category of the event (e.g., workshop, concert, conference).'),
  popularity: z
    .string()
    .describe(
      'A general description of the popularity of the event (e.g., high, medium, low).'
    ),
});
export type EventPriceClassifierInput = z.infer<
  typeof EventPriceClassifierInputSchema
>;

const EventPriceClassifierOutputSchema = z.object({
  displayPrice: z
    .boolean()
    .describe(
      'Whether the price information should be displayed to the user. True if the event warrants showing the price, false otherwise.'
    ),
  reason: z
    .string()
    .describe(
      'A brief explanation for why the price should or should not be displayed.'
    ),
});
export type EventPriceClassifierOutput = z.infer<
  typeof EventPriceClassifierOutputSchema
>;

export async function shouldDisplayPrice(
  input: EventPriceClassifierInput
): Promise<EventPriceClassifierOutput> {
  return eventPriceClassifierFlow(input);
}

const eventPriceClassifierPrompt = ai.definePrompt({
  name: 'eventPriceClassifierPrompt',
  input: {schema: EventPriceClassifierInputSchema},
  output: {schema: EventPriceClassifierOutputSchema},
  prompt: `Determine whether the price information for an event should be displayed to the user based on the event's category and popularity.

Consider these factors:
- Display the price if the event is not free and/or is not universally accessible.
- Do not display the price if the event is free or is something that the college provides to all students.

Event Category: {{{category}}}
Event Popularity: {{{popularity}}}

Based on these factors, should the price be displayed? Answer true or false.
Also, briefly explain your reasoning.

Your output must be in a valid JSON format.`,
});

const eventPriceClassifierFlow = ai.defineFlow(
  {
    name: 'eventPriceClassifierFlow',
    inputSchema: EventPriceClassifierInputSchema,
    outputSchema: EventPriceClassifierOutputSchema,
  },
  async input => {
    const {output} = await eventPriceClassifierPrompt(input);
    return output!;
  }
);
