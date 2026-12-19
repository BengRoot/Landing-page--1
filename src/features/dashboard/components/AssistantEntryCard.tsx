import { useState, type FormEvent } from 'react';
import { ArrowRight, Bot } from 'lucide-react';
import { useWorkspace } from '@/app/useWorkspace';
import { Badge, Button, Card } from '@/components/ui';

const STARTER_PROMPTS = [
  'Summarize my urgent tasks into a client update',
  'Draft a Q1 sprint kickoff agenda',
  'Outline key risks in our discovery brief',
];

/**
 * Embedded AI Assistant launchpad on the Dashboard.
 */
export function AssistantEntryCard() {
  const { launchAssistantWithPrompt } = useWorkspace();
  const [prompt, setPrompt] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = prompt.trim();
    if (trimmed.length < 3) {
      setError('Enter at least 3 characters to start a conversation.');
      return;
    }
    setError('');
    launchAssistantWithPrompt(trimmed);
  };

  return (
    <Card
      padding="lg"
      className="bg-[#0F1116] border-white/[0.1] border-t-2 border-t-[#7C5CFF]"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-[#7C5CFF]/15 border border-[#7C5CFF]/35 flex items-center justify-center text-[#B4A2FF]">
            <Bot className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#F4F5F8]">Nexa Assistant</h3>
            <p className="text-xs text-[#9CA3B8]">
              Launch a contextual thread from your workspace overview.
            </p>
          </div>
        </div>
        <Badge variant="demo">Simulated in Demo</Badge>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value);
              if (error) setError('');
            }}
            placeholder="Ask Nexa Assistant to draft, summarize, or plan..."
            aria-label="Prompt for Nexa Assistant"
            aria-invalid={Boolean(error)}
            className="flex-1 bg-[#090A0F] border border-white/[0.1] rounded-lg px-3.5 py-2.5 text-sm text-[#F4F5F8] placeholder:text-[#5E6478] focus:outline-none focus:border-[#7C5CFF] focus:ring-1 focus:ring-[#7C5CFF]/40"
          />
          <Button
            type="submit"
            rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
            className="shrink-0"
          >
            Start Thread
          </Button>
        </div>
        {error && <p className="text-xs text-[#FCA5A5]">{error}</p>}
      </form>

      <div className="flex flex-wrap items-center gap-2 mt-3.5">
        <span className="text-[11px] font-mono text-[#5E6478]">Try:</span>
        {STARTER_PROMPTS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => launchAssistantWithPrompt(item)}
            className="text-xs text-[#9CA3B8] hover:text-[#F4F5F8] bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded-md px-2.5 py-1 transition-colors cursor-pointer"
          >
            {item}
          </button>
        ))}
      </div>
    </Card>
  );
}
