'use client';

import { useQuery } from '@tanstack/react-query';
import { Conversation } from '@/types/messaging';

async function fetchConversations(): Promise<Conversation[]> {
  const res = await fetch('/api/messaging/conversations');
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to fetch conversations');
  }
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export function ConversationList({ onSelectConversation }: { onSelectConversation: (id: string) => void }) {
  const { data: conversations, isLoading, error } = useQuery({
    queryKey: ['conversations'],
    queryFn: fetchConversations,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-lime"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-red-500 bg-red-500/10 rounded-lg">
        Error: {error instanceof Error ? error.message : 'Unknown error'}
      </div>
    );
  }

  if (!conversations || conversations.length === 0) {
    return (
      <div className="p-8 text-center text-white/40">
        No conversations yet.
      </div>
    );
  }

  return (
    <div className="divide-y divide-white/06">
      {conversations.map((conversation) => (
        <div 
          key={conversation.id} 
          onClick={() => onSelectConversation(conversation.id)}
          className="p-4 hover:bg-white/05 cursor-pointer transition-colors"
        >
          <h3 className="text-sm font-bold text-white">{conversation.title}</h3>
          <p className="text-xs text-white/40 truncate mt-1">
            {Array.isArray(conversation.last_message) 
              ? conversation.last_message[0]?.content 
              : conversation.last_message?.content || 'No messages yet'}
          </p>
        </div>
      ))}
    </div>
  );
}

