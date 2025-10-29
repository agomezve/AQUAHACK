'use client';

import { useEffect } from 'react';

export function FlowiseChatbot() {
  useEffect(() => {
    // Check if the script is already added
    if (document.getElementById('flowise-chatbot-script')) {
      // Potentially re-initialize if needed, though Flowise might handle this
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/flowise-embed/dist/web.js';
    script.type = 'module';
    script.async = true;
    script.id = 'flowise-chatbot-script';

    script.onload = () => {
      if (window.Chatbot) {
        window.Chatbot.init({
          chatflowid: '1cc87575-ba73-40d9-bd07-5b03a1303d24',
          apiHost: 'https://cloud.flowiseai.com',
          theme: {
            chatWindow: {
              height: '100%',
              width: '100%',
              welcomeMessage:
                'Welcome to AquaHack. Please describe the water issue you are facing, including the location and severity.',
              backgroundColor: 'hsl(var(--card))',
              botMessage: {
                backgroundColor: 'hsl(var(--muted))',
                textColor: 'hsl(var(--foreground))',
              },
              userMessage: {
                backgroundColor: 'hsl(var(--primary))',
                textColor: 'hsl(var(--primary-foreground))',
              },
              textInput: {
                backgroundColor: 'hsl(var(--background))',
                textColor: 'hsl(var(--foreground))',
                placeholder: 'Describe the issue...',
              },
            },
            button: {
                size: 'large',
            }
          },
        });
      }
    };

    document.body.appendChild(script);

    // Cleanup function to remove the script when the component unmounts
    return () => {
      const existingScript = document.getElementById('flowise-chatbot-script');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
       // Flowise might add its own elements to the body, clean them up too
      const flowiseRoot = document.getElementById('flowise-chatbot');
       if(flowiseRoot) {
        document.body.removeChild(flowiseRoot);
       }
    };
  }, []);

  return <div id="chatbot-container" className="h-full w-full" />;
}

declare global {
    interface Window {
        Chatbot: {
            init: (options: any) => void;
        }
    }
}
