import { config } from 'dotenv';
config();

import '@/ai/flows/generate-troubleshooting-steps.ts';
import '@/ai/flows/summarize-conversation-context.ts';