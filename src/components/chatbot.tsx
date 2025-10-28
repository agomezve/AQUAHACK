'use client';

import { reportIssueViaChatbot } from '@/ai/flows/report-issue-via-chatbot';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Bot, Mic, Send, User } from 'lucide-react';
import * as React from 'react';
import { Logo } from './icons/logo';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { useTranslations } from '@/hooks/use-translations';

type Message = {
  id: string;
  role: 'user' | 'bot' | 'loading';
  content: React.ReactNode;
};

export function Chatbot() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState('');
  const { toast } = useToast();
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);
  const { t, language } = useTranslations();

  React.useEffect(() => {
    // Add initial welcome message
    setMessages([
      {
        id: 'start',
        role: 'bot',
        content: t('welcomeMessage'),
      },
    ]);
  }, [t]);

  React.useEffect(() => {
    // Scroll to bottom when new messages are added
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    const loadingMessage: Message = { id: 'loading', role: 'loading', content: t('analyzing') };
    setMessages((prev) => [...prev, userMessage, loadingMessage]);
    setInput('');

    try {
      const result = await reportIssueViaChatbot({ 
        issueDescription: input,
        userLanguage: language,
      });

      if (result.issueType === 'Unknown' || result.severity === 'Unknown' || result.location === 'Unknown') {
        const clarificationMessage: Message = {
            id: Date.now().toString() + '-clarification',
            role: 'bot',
            content: t('clarificationMessage'),
        };
        setMessages((prev) => prev.filter((m) => m.id !== 'loading').concat(clarificationMessage));
        return;
      }

      const botResponseContent = (
        <div className="space-y-2">
          <p>{t('reportThanks')}</p>
          <Alert variant="destructive">
            <Bot className="h-4 w-4" />
            <AlertTitle>{t('immediateGuidance')}</AlertTitle>
            <AlertDescription>{result.guidance}</AlertDescription>
          </Alert>
          <div className="text-xs text-muted-foreground space-y-1 pt-2">
            <p><strong>{t('issueType')}:</strong> {result.issueType}</p>
            <p><strong>{t('severity')}:</strong> {result.severity}</p>
            <p><strong>{t('location')}:</strong> {result.location}</p>
          </div>
        </div>
      );

      const botMessage: Message = { id: Date.now().toString() + '-bot', role: 'bot', content: botResponseContent };
      setMessages((prev) => prev.filter((m) => m.id !== 'loading').concat(botMessage));
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: Date.now().toString() + '-error',
        role: 'bot',
        content: t('errorProcessing'),
      };
      setMessages((prev) => prev.filter((m) => m.id !== 'loading').concat(errorMessage));
      toast({
        variant: 'destructive',
        title: t('errorToastTitle'),
        description: t('errorToastDescription'),
      });
    }
  };

  const handleMicClick = () => {
    toast({
      title: t('voiceInputSoon'),
      description: t('voiceInputWip'),
    });
  };

  return (
    <div className="flex h-full flex-col">
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="container space-y-6 p-4 md:p-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-start gap-3',
                message.role === 'user' && 'flex-row-reverse'
              )}
            >
              <Avatar className="h-8 w-8 shrink-0">
                <AvatarFallback>
                  {message.role === 'user' ? (
                    <User className="h-4 w-4" />
                  ) : (
                    <Logo className="h-5 w-5 text-primary" />
                  )}
                </AvatarFallback>
              </Avatar>
              <div
                className={cn(
                  'max-w-[80%] rounded-lg p-3 text-sm shadow-sm',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                {message.content}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="border-t bg-background p-4">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('describeIssue')}
            className="flex-1"
            autoComplete="off"
          />
          <Button type="button" variant="ghost" size="icon" onClick={handleMicClick}>
            <Mic className="h-5 w-5" />
            <span className="sr-only">{t('useVoice')}</span>
          </Button>
          <Button type="submit" size="icon">
            <Send className="h-5 w-5" />
            <span className="sr-only">{t('send')}</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
