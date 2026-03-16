'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { ConversationList } from '@/components/messaging/ConversationList';
import { MessageList } from '@/components/messaging/MessageList';
import { MessageInput } from '@/components/messaging/MessageInput';
import { User } from '@supabase/supabase-js';

export default function VendorMessagesPage() {
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        setUser(data.user);
      }
    };
    getUser();
  }, [supabase]);

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white">Messages</h1>
        <p className="text-sm text-white/40">Manage your conversations with customers</p>
      </div>

      <div className="flex-1 flex bg-ink2 border border-white/06 rounded-2xl overflow-hidden">
        {/* Sidebar */}
        <div className="w-80 border-r border-white/06 flex flex-col">
          <div className="p-4 border-b border-white/06">
            <div className="relative">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <div className="w-4 h-4 text-white/20" /> {/* Replace with icon if needed */}
              </div>
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full bg-white/05 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-lime/50 transition-colors"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <ConversationList onSelectConversation={setSelectedConversationId} />
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-ink3/50">
          {selectedConversationId && user ? (
            <>
              <div className="flex-1 overflow-y-auto">
                <MessageList conversationId={selectedConversationId} />
              </div>
              <div className="p-4 border-t border-white/06 bg-ink2/50">
                <MessageInput conversationId={selectedConversationId} senderId={user.id} />
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 rounded-full bg-white/05 flex items-center justify-center mb-4">
                <div className="w-8 h-8 text-white/20" /> {/* Replace with icon */}
              </div>
              <h3 className="text-lg font-bold text-white">No conversation selected</h3>
              <p className="text-sm text-white/40 max-w-xs mt-2">
                Choose a conversation from the sidebar to start messaging your customers.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

