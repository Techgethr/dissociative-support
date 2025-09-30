'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Authenticated } from 'convex/react';

type ChatMessage = { role: 'user' | 'assistant'; content: string };

export default function ChatPage() {
  return (
    <main className="p-8 flex flex-col gap-4 max-w-2xl">
      <h1 className="text-3xl font-bold">Chat</h1>
      <Authenticated>
        <ChatUI />
      </Authenticated>
      <div className="text-sm opacity-70">
        Conversations are not stored. If you refresh, messages will be lost.
      </div>
    </main>
  );
}

function ChatUI() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  async function sendMessage() {
    const text = input.trim();
    if (!text) return;
    setInput('');
    const next: ChatMessage[] = [...messages, { role: 'user' as const, content: text }];
    setMessages(next);
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      });
      if (!res.ok || !res.body) {
        throw new Error('Failed');
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = '';
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        reply += chunk;
        setMessages((prev) => {
          const copy = [...prev];
          // if last is assistant, append; else push
          if (copy.length > 0 && copy[copy.length - 1].role === 'assistant') {
            copy[copy.length - 1] = { role: 'assistant', content: reply };
          } else {
            copy.push({ role: 'assistant', content: reply });
          }
          return copy;
        });
      }
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' },
      ]);
    } finally {
      setLoading(false);
      scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 bg-slate-200 dark:bg-slate-800 p-4 rounded-md min-h-48">
        {messages.length === 0 && (
          <div className="text-sm opacity-70">Say hello to start a conversation.</div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
            <div
              className={`inline-block px-3 py-2 rounded-md text-sm ${
                m.role === 'user'
                  ? 'bg-foreground text-background'
                  : 'bg-white dark:bg-slate-900'
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {loading && <div className="text-xs opacity-70">Assistant is typing…</div>}
        <div ref={scrollRef} />
      </div>
      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage();
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 px-3 py-2 rounded-md border border-slate-300 dark:border-slate-700"
        />
        <button
          type="submit"
          disabled={!canSend}
          className="px-4 py-2 rounded-md bg-foreground text-background disabled:opacity-60"
        >
          {loading ? 'Sending…' : 'Send'}
        </button>
      </form>
    </div>
  );
}


