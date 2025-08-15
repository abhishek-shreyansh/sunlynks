'use server';

import { z } from 'zod';
import { suggestKwCapacity } from '@/ai/flows/suggest-kw-capacity';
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

export async function handleEnquiry(
  prevState: EnquiryFormState,
  formData: FormData,
): Promise<EnquiryFormState> {
  const validatedFields = EnquiryFormSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    const { errors } = validatedFields.error;
    return {
      message: "Validation failed. Please check the fields.",
      fields: {
        electricityBill: formData.get('electricityBill')?.toString(),
        sunlightHours: formData.get('sunlightHours')?.toString(),
        roofDetails: formData.get('roofDetails')?.toString(),
      },
      issues: errors.map((issue) => issue.message),
    };
  }
  
  try {
    const result = await suggestKwCapacity(validatedFields.data);
    return {
      message: "Suggestion generated successfully.",
      data: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "An error occurred while generating the suggestion. Please try again.",
    };
  }
}
