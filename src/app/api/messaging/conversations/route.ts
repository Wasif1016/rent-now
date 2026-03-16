import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';
import { Conversation } from '@/types/messaging';

export async function POST(req: Request) {
  const { listing_id, booking_id, title, participant_id, role } = await req.json();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('conversations')
    .insert([{ listing_id, booking_id, title }])
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const conversation = data as Conversation;

  const { error: participantError } = await supabase
    .from('conversation_participants')
    .insert([
      { conversation_id: conversation.id, user_id: participant_id, role },
    ]);

  if (participantError) {
    return NextResponse.json({ error: participantError.message }, { status: 500 });
  }

  return NextResponse.json(conversation);
}

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('conversations')
    .select('*, participant:conversation_participants(*), last_message:messages(*)')
    .order('created_at', { foreignTable: 'messages', ascending: false })
    .limit(1, { foreignTable: 'messages' });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
