'use server';

import {
  aiPoweredContentReview,
  AIPoweredContentReviewInput,
} from '@/ai/flows/ai-powered-content-review';
import { z } from 'zod';

const formSchema = z.object({
  content: z.string().min(50, 'Content must be at least 50 characters long.'),
});

type State = {
  suggestions?: string;
  error?: string | null;
};

export async function aiPoweredContentReviewAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  try {
    const content = formData.get('content');
    const validatedFields = formSchema.safeParse({ content });

    if (!validatedFields.success) {
      return {
        error:
          validatedFields.error.flatten().fieldErrors.content?.[0] ||
          'Invalid input.',
      };
    }

    const input: AIPoweredContentReviewInput = {
      content: validatedFields.data.content,
    };
    
    const result = await aiPoweredContentReview(input);

    if (result.suggestions) {
      return { suggestions: result.suggestions, error: null };
    } else {
      return { error: 'Failed to get suggestions from the AI. Please try again.' };
    }
  } catch (error) {
    console.error('AI Content Review Error:', error);
    return { error: 'An unexpected error occurred. Please check your connection or API configuration and try again.' };
  }
}
