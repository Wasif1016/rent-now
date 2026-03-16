export type Conversation = {
  id: string;
  created_at: string;
  updated_at: string;
  listing_id?: string;
  booking_id?: string;
  title?: string;
  // The other participant in the conversation
  participant: ConversationParticipant | ConversationParticipant[];
  // The last message in the conversation
  last_message: Message | Message[];
};

export type ConversationParticipant = {
  id: string;
  conversation_id: string;
  user_id: string;
  role: 'customer' | 'vendor';
  created_at: string;
};

export type Message = {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  metadata?: {
    type: 'booking-card';
    booking_id: string;
  };
  created_at: string;
  read_at?: string;
};

export type NewMessage = {
  conversation_id: string;
  sender_id: string;
  content: string;
  metadata?: {
    type: 'booking-card';
    booking_id: string;
  };
};

