'use client';

import { useState } from 'react';
import { Bot } from 'lucide-react';

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import type { Message } from '@/lib/types';
import { getAiResponse } from '@/app/actions';
import { TicketDialog } from './ticket-dialog';
import { ChatMessages } from './chat-messages';
import { ChatInput } from './chat-input';

export function ChatbotInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: 'Hello! I am the Smart IT Helpdesk Assistant. How can I help you today?',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (input: string) => {
    if (!input.trim()) return;

    const userMessage: Message = { id: crypto.randomUUID(), role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const aiResponse = await getAiResponse(userMessage.content);
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: aiResponse,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: 'Sorry, something went wrong. Please try again.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl h-[85vh] md:h-[80vh] flex flex-col shadow-2xl rounded-xl">
      <CardHeader className="flex flex-row items-center justify-between border-b">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Avatar>
              <AvatarFallback>AI</AvatarFallback>
              <div className="bg-primary rounded-full p-2 flex items-center justify-center">
                <Bot className="text-primary-foreground h-6 w-6" />
              </div>
            </Avatar>
            <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-card" />
          </div>
          <div>
            <CardTitle className="text-lg font-headline">Smart IT Helpdesk Assistant</CardTitle>
            <CardDescription className="flex items-center gap-1 text-xs">AI-powered support</CardDescription>
          </div>
        </div>
        <TicketDialog />
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ChatMessages messages={messages} isLoading={isLoading} />
      </CardContent>
      <CardFooter className="border-t pt-6">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </CardFooter>
    </Card>
  );
}
