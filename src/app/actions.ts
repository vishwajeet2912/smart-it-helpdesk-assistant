'use server';

import { generateTroubleshootingSteps } from '@/ai/flows/generate-troubleshooting-steps';

export async function getAiResponse(newMessage: string): Promise<string> {
  try {
    const result = await generateTroubleshootingSteps({
      issueDescription: newMessage,
    });
    return result.steps;
  } catch (e) {
    console.error(e);
    return "I'm sorry, I'm having trouble processing your request. Please try again, or raise a ticket for human assistance.";
  }
}
