import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@workos-inc/authkit-nextjs';

export async function POST(req: NextRequest) {
  const { user } = await withAuth();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = body?.messages ?? [];

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'OpenAI API key not configured' }, { status: 500 });
    }

    const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        max_tokens: 1000,
        stream: true,
        messages: [
          {
            role: 'system',
            content:
              'You are a supportive, empathetic assistant for people with dissociative disorders. Offer gentle guidance, grounding techniques, and helpful information. Keep responses concise, non-clinical, and avoid storing or recalling personal details.',
          },
          ...messages,
        ],
        temperature: 0.7,
      }),
    });

    if (!upstream.ok || !upstream.body) {
      const err = await upstream.text();
      return NextResponse.json({ error: 'OpenAI error', details: err }, { status: 502 });
    }

    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        const reader = upstream.body!.getReader();
        const decoder = new TextDecoder();
        const encoder = new TextEncoder();

        function onChunk({ done, value }: ReadableStreamReadResult<Uint8Array>) {
          if (done) {
            controller.close();
            return;
          }
          const text = decoder.decode(value, { stream: true });
          // Parse SSE lines and extract delta content
          for (const line of text.split('\n')) {
            const trimmed = line.trim();
            if (!trimmed.startsWith('data:')) continue;
            const json = trimmed.replace(/^data:\s*/, '');
            if (json === '[DONE]') {
              controller.close();
              return;
            }
            try {
              const payload = JSON.parse(json);
              const delta: string = payload?.choices?.[0]?.delta?.content ?? '';
              if (delta) {
                controller.enqueue(encoder.encode(delta));
              }
            } catch {
              // ignore malformed line
            }
          }
          reader.read().then(onChunk).catch(() => controller.close());
        }
        reader.read().then(onChunk).catch(() => controller.close());
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'Request failed' }, { status: 400 });
  }
}


