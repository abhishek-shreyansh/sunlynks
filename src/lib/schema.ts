import { z } from 'zod';
import type { SuggestKwCapacityOutput } from '@/ai/flows/suggest-kw-capacity';

export const EnquiryFormSchema = z.object({
  electricityBill: z.coerce.number().min(1, { message: 'Please enter a valid monthly bill.' }),
  sunlightHours: z.coerce.number().min(1, 'Please enter valid daily sunlight hours.').max(24, 'Sunlight hours cannot exceed 24.'),
  roofDetails: z.string().min(10, { message: 'Please provide some details about your roof.' }),
});

export type EnquiryFormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
  data?: SuggestKwCapacityOutput;
};
