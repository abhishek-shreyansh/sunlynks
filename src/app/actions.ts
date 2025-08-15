'use server';

import { suggestKwCapacity } from '@/ai/flows/suggest-kw-capacity';
import { EnquiryFormSchema } from '@/lib/schema';
import type { EnquiryFormState } from '@/lib/schema';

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
