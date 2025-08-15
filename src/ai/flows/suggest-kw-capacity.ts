'use server';

/**
 * @fileOverview This file defines a Genkit flow to suggest an appropriate solar panel kW capacity based on user-provided electricity bill and sunlight hours.
 *
 * - suggestKwCapacity - A function that handles the kW capacity suggestion process.
 * - SuggestKwCapacityInput - The input type for the suggestKwCapacity function.
 * - SuggestKwCapacityOutput - The return type for the suggestKwCapacity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestKwCapacityInputSchema = z.object({
  electricityBill: z
    .number()
    .describe('The average monthly electricity bill in dollars.'),
  sunlightHours: z
    .number()
    .describe('The average daily sunlight hours for the location.'),
});
export type SuggestKwCapacityInput = z.infer<typeof SuggestKwCapacityInputSchema>;

const SuggestKwCapacityOutputSchema = z.object({
  suggestedKwCapacity: z
    .number()
    .describe('The suggested solar panel kW capacity.'),
  justification: z
    .string()
    .describe('The justification for the suggested kW capacity.'),
});
export type SuggestKwCapacityOutput = z.infer<typeof SuggestKwCapacityOutputSchema>;

export async function suggestKwCapacity(input: SuggestKwCapacityInput): Promise<SuggestKwCapacityOutput> {
  return suggestKwCapacityFlow(input);
}

const suggestKwCapacityPrompt = ai.definePrompt({
  name: 'suggestKwCapacityPrompt',
  input: {schema: SuggestKwCapacityInputSchema},
  output: {schema: SuggestKwCapacityOutputSchema},
  prompt: `You are a solar energy expert. A homeowner will provide their average monthly electricity bill and average daily sunlight hours for their location. You will use this information to suggest an appropriate solar panel kW capacity for their needs and provide a short justification.

Electricity Bill: ${'{{electricityBill}}'}
Sunlight Hours: ${'{{sunlightHours}}'}

Suggest a solar panel kW capacity and justify your suggestion:
`,
});

const suggestKwCapacityFlow = ai.defineFlow(
  {
    name: 'suggestKwCapacityFlow',
    inputSchema: SuggestKwCapacityInputSchema,
    outputSchema: SuggestKwCapacityOutputSchema,
  },
  async input => {
    const {output} = await suggestKwCapacityPrompt(input);
    return output!;
  }
);
