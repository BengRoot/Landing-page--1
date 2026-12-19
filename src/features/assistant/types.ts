export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  mode?: 'demo' | 'live';
}

export interface AssistantThread {
  id: string;
  title: string;
  updatedAt: string;
  messages: ChatMessage[];
}
