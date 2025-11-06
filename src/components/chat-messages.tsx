'use client';

import { useRef, useEffect } from 'react';
import { Bot, User } from 'lucide-react';

import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import type { Message } from '@/lib/types';

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div');
      if (viewport) {
        setTimeout(() => {
          viewport.scrollTop = viewport.scrollHeight;
        }, 100);
      }
    }
  }, [messages, isLoading]);

  return (
    <ScrollArea className="h-full" ref={scrollAreaRef}>
      <div className="p-4 space-y-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn('flex items-end gap-3', message.role === 'user' ? 'justify-end' : 'justify-start')}
          >
            {message.role === 'assistant' && (
              <Avatar className="w-8 h-8">
                <AvatarFallback>AI</AvatarFallback>
                <div className="bg-primary rounded-full p-1.5 flex items-center justify-center">
                  <Bot className="text-primary-foreground w-5 h-5" />
                </div>
              </Avatar>
            )}
            <div
              className={cn(
                'p-3 rounded-lg max-w-sm md:max-w-md shadow-md',
                message.role === 'user'
                  ? 'bg-primary text-primary-foreground rounded-br-none'
                  : 'bg-card text-card-foreground rounded-bl-none'
              )}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
            </div>
            {message.role === 'user' && (
              <Avatar className="w-8 h-8">
                <AvatarFallback>U</AvatarFallback>
                <div className="bg-accent rounded-full p-1.5 flex items-center justify-center">
                  <User className="text-accent-foreground w-5 h-5" />
                </div>
              </Avatar>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex items-end gap-3 justify-start">
            <Avatar className="w-8 h-8">
              <AvatarFallback>AI</AvatarFallback>
              <div className="bg-primary rounded-full p-1.5 flex items-center justify-center">
                <Bot className="text-primary-foreground w-5 h-5" />
              </div>
            </Avatar>
            <div className="p-3 rounded-lg bg-card text-card-foreground rounded-bl-none shadow-md">
              <div className="flex items-center space-x-1">
                <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce"></span>
              </div>
            </div>
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
