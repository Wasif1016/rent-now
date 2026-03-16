import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useMessagingStore } from '@/lib/messaging-store';
import { createClient } from '@/lib/supabase/client';
import { Message, NewMessage } from '@/types/messaging';

export function useMessaging(conversationId: string) {
  const queryClient = useQueryClient();
  const { addMessage, setTyping } = useMessagingStore();
  const supabase = createClient();

  useEffect(() => {
    const channel = supabase.channel(`realtime:${conversationId}`);

    channel
      .on('broadcast', { event: 'typing' }, (payload) => {
        setTyping(conversationId, payload.isTyping);
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conversationId}` }, (payload) => {
        addMessage(payload.new as Message);
        queryClient.invalidateQueries({ queryKey: ['conversations'] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [conversationId, addMessage, setTyping, queryClient, supabase]);

  const sendMessage = async (message: NewMessage) => {
    await fetch('/api/messaging/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
    });
  };

  const sendTypingIndicator = (isTyping: boolean) => {
    const channel = supabase.channel(`realtime:${conversationId}`);
    channel.send({
      type: 'broadcast',
      event: 'typing',
      payload: { isTyping },
    });
  };

  return { sendMessage, sendTypingIndicator };
}

