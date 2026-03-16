'use client';

import { useQuery } from '@tanstack/react-query';
import { useMessagingStore } from '@/lib/messaging-store';
import { useMessaging } from '@/hooks/use-messaging';
import { Message } from '@/types/messaging';

async function fetchMessages(conversationId: string): Promise<Message[]> {
  const res = await fetch(`/api/messaging/messages?conversation_id=${conversationId}`);
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to fetch messages');
  }
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export function MessageList({ conversationId }: { conversationId: string }) {
  const { data: initialMessages, isLoading, error } = useQuery({
    queryKey: ['messages', conversationId],
    queryFn: () => fetchMessages(conversationId),
  });

  const { messages } = useMessagingStore();
  useMessaging(conversationId);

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

  const allMessages = [...(initialMessages || []), ...messages];

  if (allMessages.length === 0) {
    return (
      <div className="p-8 text-center text-white/40">
        No messages yet.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      {allMessages.map((message) => (
        <div key={message.id} className="max-w-[80%] bg-white/05 rounded-2xl p-3">
          <p className="text-sm text-white">{message.content}</p>
          <p className="text-[10px] text-white/20 mt-1">
            {new Date(message.created_at).toLocaleTimeString()}
          </p>
        </div>
      ))}
    </div>
  );
}

