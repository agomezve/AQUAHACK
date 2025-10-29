'use client';

import { FlowiseChatbot } from '@/components/flowise-chatbot';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslations } from '@/hooks/use-translations';
import { useState } from 'react';

export default function ReportIssuePage() {
  const { t } = useTranslations();
  const [chatKey, setChatKey] = useState(0);

  const handleNewReport = () => {
    setChatKey(prevKey => prevKey + 1);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="container mx-auto flex max-w-4xl flex-1 flex-col py-4 md:py-8">
        <Card className="flex flex-1 flex-col overflow-hidden">
          <CardHeader>
            <CardTitle>{t('aiChatReport')}</CardTitle>
            <CardDescription>{t('welcomeMessage')}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col items-center justify-center space-y-4">
             <p className="text-sm text-muted-foreground text-center">
                Click the button to start a new report. The chat window will open.
             </p>
            <Button onClick={handleNewReport}>{t('dashboard_report_cta')}</Button>
            <FlowiseChatbot key={chatKey} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
