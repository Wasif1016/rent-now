import { create } from 'zustand';
import { Message } from '@/types/messaging';

interface MessagingState {
  messages: Message[];
  typing: Record<string, boolean>;
  unread: Record<string, number>;
  addMessage: (message: Message) => void;
  setTyping: (conversationId: string, isTyping: boolean) => void;
  setUnread: (conversationId: string, count: number) => void;
}

export const useMessagingStore = create<MessagingState>((set) => ({
  messages: [],
  typing: {},
  unread: {},
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  setTyping: (conversationId, isTyping) =>
    set((state) => ({ ...state, typing: { ...state.typing, [conversationId]: isTyping } })),
  setUnread: (conversationId, count) =>
    set((state) => ({ ...state, unread: { ...state.unread, [conversationId]: count } })),
}));

