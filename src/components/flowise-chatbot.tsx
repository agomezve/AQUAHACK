'use client';

import { useEffect, useRef } from 'react';

export function FlowiseChatbot() {
  const initialized = useRef(false);

  useEffect(() => {
    // This function cleans up existing Flowise elements.
    const cleanupFlowise = () => {
      const existingScript = document.getElementById('flowise-chatbot-script');
      if (existingScript) {
        existingScript.remove();
      }
      const flowiseRoot = document.getElementById('flowise-chatbot');
      if (flowiseRoot) {
        flowiseRoot.remove();
      }
      // Also remove the bubble if it exists
      const bubble = document.querySelector('flowise-chatbot-bubble');
      if(bubble) {
        bubble.remove();
      }
    };
    
    cleanupFlowise();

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
            button: {
                backgroundColor: "hsl(var(--primary))",
                right: 20,
                bottom: 20,
                size: "medium",
                iconColor: "white",
                customIconSrc: "https://raw.githubusercontent.com/walkxcode/dashboard-icons/main/svg/google-messages.svg",
            },
            chatWindow: {
              welcomeMessage: 'Welcome to AquaHack. Please describe the water issue you are facing, including the location and severity.',
              backgroundColor: "hsl(var(--card))",
              height: 600,
              width: 400,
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
                placeholder: 'Describe the issue...',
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

    // This cleanup function will run when the component is unmounted.
    return () => {
      cleanupFlowise();
    };
  }, []); // The empty dependency array ensures this effect runs once on mount.

  // This component doesn't render anything itself, it just manages the script.
  return null;
}

declare global {
    interface Window {
        Chatbot: {
            init: (options: any) => void;
        }
    }
}
