'use server';
/**
 * @fileOverview An AI agent that generates step-by-step troubleshooting instructions for IT issues.
 *
 * - generateTroubleshootingSteps - A function that generates troubleshooting steps.
 * - GenerateTroubleshootingStepsInput - The input type for the generateTroubleshootingSteps function.
 * - GenerateTroubleshootingStepsOutput - The return type for the generateTroubleshootingSteps function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTroubleshootingStepsInputSchema = z.object({
  issueDescription: z
    .string()
    .describe('A detailed description of the IT issue the user is experiencing.'),
});
export type GenerateTroubleshootingStepsInput = z.infer<
  typeof GenerateTroubleshootingStepsInputSchema
>;

const GenerateTroubleshootingStepsOutputSchema = z.object({
  steps: z
    .string()
    .describe(
      'A numbered list of step-by-step troubleshooting instructions to resolve the issue.'
    ),
});
export type GenerateTroubleshootingStepsOutput = z.infer<
  typeof GenerateTroubleshootingStepsOutputSchema
>;

export async function generateTroubleshootingSteps(
  input: GenerateTroubleshootingStepsInput
): Promise<GenerateTroubleshootingStepsOutput> {
  return generateTroubleshootingStepsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTroubleshootingStepsPrompt',
  input: {schema: GenerateTroubleshootingStepsInputSchema},
  output: {schema: GenerateTroubleshootingStepsOutputSchema},
  prompt: `You are an AI IT support assistant. A user has described an IT issue they are experiencing. Generate a numbered list of step-by-step troubleshooting instructions to resolve the issue. Be as clear and specific as possible.

Issue Description: {{{issueDescription}}}`,
});

const generateTroubleshootingStepsFlow = ai.defineFlow(
  {
    name: 'generateTroubleshootingStepsFlow',
    inputSchema: GenerateTroubleshootingStepsInputSchema,
    outputSchema: GenerateTroubleshootingStepsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
