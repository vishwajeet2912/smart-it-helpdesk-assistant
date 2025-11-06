'use server';

/**
 * @fileOverview Summarizes the conversation history to provide context for the chatbot.
 *
 * - summarizeConversationContext - A function that summarizes the conversation history.
 * - SummarizeConversationContextInput - The input type for the summarizeConversationContext function.
 * - SummarizeConversationContextOutput - The return type for the summarizeConversationContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeConversationContextInputSchema = z.object({
  conversationHistory: z
    .string()
    .describe('The complete history of the conversation.'),
});
export type SummarizeConversationContextInput = z.infer<
  typeof SummarizeConversationContextInputSchema
>;

const SummarizeConversationContextOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the conversation history.'),
});
export type SummarizeConversationContextOutput = z.infer<
  typeof SummarizeConversationContextOutputSchema
>;

export async function summarizeConversationContext(
  input: SummarizeConversationContextInput
): Promise<SummarizeConversationContextOutput> {
  return summarizeConversationContextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeConversationContextPrompt',
  input: {schema: SummarizeConversationContextInputSchema},
  output: {schema: SummarizeConversationContextOutputSchema},
  prompt: `You are an AI assistant that summarizes conversation histories into concise summaries.

  Please summarize the following conversation history:

  {{conversationHistory}}`,
});

const summarizeConversationContextFlow = ai.defineFlow(
  {
    name: 'summarizeConversationContextFlow',
    inputSchema: SummarizeConversationContextInputSchema,
    outputSchema: SummarizeConversationContextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
