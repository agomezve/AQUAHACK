'use client';

import { useEffect } from 'react';
import { useTranslations } from '@/hooks/use-translations';

export function FlowiseChatbot() {
  const { t } = useTranslations();
  
  useEffect(() => {
    const cleanupFlowise = () => {
      const existingScript = document.getElementById('flowise-chatbot-script');
      if (existingScript) {
        existingScript.remove();
      }
      const chatbotContainer = document.getElementById('chatbot');
      if (chatbotContainer) {
        chatbotContainer.innerHTML = '';
      }
    };
    
    cleanupFlowise();

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/flowise-embed@latest/dist/web.js';
    script.type = 'module';
    script.async = true;
    script.id = 'flowise-chatbot-script';

    script.onload = () => {
      if (window.Chatbot) {
        window.Chatbot.initFull({
          chatflowid: '1cc87575-ba73-40d9-bd07-5b03a1303d24',
          apiHost: 'https://cloud.flowiseai.com',
          chatflowConfig: {
            onMessage: (message: { type: string; message: any; isJSON: boolean }) => {
              if (message.type === 'end' && message.isJSON) {
                const event = new CustomEvent('flowise-json', { detail: message.message });
                window.dispatchEvent(event);
              }
            }
          },
          theme: {
            chatWindow: {
              welcomeMessage: t('welcomeMessage'),
              backgroundColor: "hsl(var(--background))",
              height: '100%',
              width: '100%',
              fontSize: 16,
              poweredByTextColor: "hsl(var(--muted-foreground))",
              botMessage: {
                backgroundColor: "hsl(var(--muted))",
                textColor: "hsl(var(--foreground))",
                showAvatar: true,
                avatarSrc: "https://i.imgur.com/rASmN1U.png",
              },
              userMessage: {
                backgroundColor: "hsl(var(--primary))",
                textColor: "hsl(var(--primary-foreground))",
                showAvatar: false,
              },
              textInput: {
                placeholder: t('describeIssue'),
                backgroundColor: "hsl(var(--background))",
                textColor: "hsl(var(--foreground))",
                sendButtonColor: "hsl(var(--primary))",
              }
            }
          }
        });
      }
    };

    document.body.appendChild(script);

    return () => {
      cleanupFlowise();
    };
  }, [t]);

  return <div id="chatbot" className="h-full w-full"></div>;
}

declare global {
    interface Window {
        Chatbot: {
            init: (options: any) => void;
            initFull: (options: any) => void;
        }
    }
}
