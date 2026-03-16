'use client';

import { useState } from 'react';
import { useMessaging } from '@/hooks/use-messaging';
import { NewMessage } from '@/types/messaging';

export function MessageInput({ conversationId, senderId }: { conversationId: string, senderId: string }) {
  const [content, setContent] = useState('');
  const { sendMessage, sendTypingIndicator } = useMessaging(conversationId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    const message: NewMessage = {
      conversation_id: conversationId,
      sender_id: senderId,
      content,
    };

    sendMessage(message);
    setContent('');
    sendTypingIndicator(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setContent(e.target.value);
    sendTypingIndicator(e.target.value.length > 0);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={content}
        onChange={handleInputChange}
        placeholder="Type a message..."
        className="flex-1 bg-white/05 border border-white/10 rounded-xl py-2 px-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-lime/50 transition-colors"
      />
      <button 
        type="submit"
        disabled={!content.trim()}
        className="bg-lime text-ink font-bold px-4 py-2 rounded-xl text-sm hover:bg-[#d4ff1a] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Send
      </button>
    </form>
  );
}

