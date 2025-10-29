import { FlowiseChatbot } from '@/components/flowise-chatbot';
import { Card } from '@/components/ui/card';

export default function ReportIssuePage() {
  return (
    <div className="flex h-full flex-col">
      <div className="container mx-auto flex max-w-4xl flex-1 flex-col py-4 md:py-8">
        <Card className="flex flex-1 flex-col overflow-hidden">
          <FlowiseChatbot />
        </Card>
      </div>
    </div>
  );
}
