'use server';
/**
 * @fileOverview This file defines a Genkit flow for reviewing portfolio content and providing suggestions for improvement.
 *
 * - aiPoweredContentReview - A function that takes portfolio content as input and returns AI-powered suggestions.
 * - AIPoweredContentReviewInput - The input type for the aiPoweredContentReview function.
 * - AIPoweredContentReviewOutput - The output type for the aiPoweredContentReview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredContentReviewInputSchema = z.object({
  content: z.string().describe('The portfolio content to be reviewed.'),
});
export type AIPoweredContentReviewInput = z.infer<typeof AIPoweredContentReviewInputSchema>;

const AIPoweredContentReviewOutputSchema = z.object({
  suggestions: z.string().describe('AI-powered suggestions on clarity, conciseness, and overall presentation.'),
});
export type AIPoweredContentReviewOutput = z.infer<typeof AIPoweredContentReviewOutputSchema>;

export async function aiPoweredContentReview(input: AIPoweredContentReviewInput): Promise<AIPoweredContentReviewOutput> {
  return aiPoweredContentReviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPoweredContentReviewPrompt',
  input: {schema: AIPoweredContentReviewInputSchema},
  output: {schema: AIPoweredContentReviewOutputSchema},
  prompt: `You are an AI assistant that reviews portfolio content and provides suggestions to improve its clarity, conciseness, and overall presentation.

  Content to review: {{{content}}}

  Provide specific and actionable suggestions to make the portfolio content more professional and engaging.`,
});

const aiPoweredContentReviewFlow = ai.defineFlow(
  {
    name: 'aiPoweredContentReviewFlow',
    inputSchema: AIPoweredContentReviewInputSchema,
    outputSchema: AIPoweredContentReviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
