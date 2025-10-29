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
      const chatbotContainer = document.querySelector('flowise-chatbot');
      if (chatbotContainer) {
        chatbotContainer.remove();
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
        window.Chatbot.init({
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
            },
            button: {
                backgroundColor: "hsl(var(--destructive))",
                right: 20,
                bottom: 20,
                size: "large",
                iconColor: "white",
                boxShadow: "0 4px 14px 0 rgba(0, 0, 0, 0.25)",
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

  return null;
}

declare global {
    interface Window {
        Chatbot: {
            init: (options: any) => void;
            initFull: (options: any) => void;
        }
    }
}
