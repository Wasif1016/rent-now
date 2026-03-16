import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';
import { NewMessage } from '@/types/messaging';

export async function POST(req: Request) {
  const { conversation_id, sender_id, content, metadata } = await req.json() as NewMessage;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('messages')
    .insert([{ conversation_id, sender_id, content, metadata }])
    .select('*')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const conversationId = searchParams.get('conversation_id');
  
  if (!conversationId) {
    return NextResponse.json({ error: 'conversation_id is required' }, { status: 400 });
  }

  const supabase = await createClient();

  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('conversation_id', conversationId)
    .order('created_at', { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
