'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Authenticated } from 'convex/react';
import Sidebar from '../../components/Sidebar';

export default function ChatPage() {
  return (
    <Authenticated>
      <div className="flex h-screen">
        <Sidebar />
        <ChatContent />
      </div>
    </Authenticated>
  );
}

function ChatContent() {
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
          if (copy.length > 0 && copy[copy.length - 1].role === 'assistant') {
            copy[copy.length - 1] = { role: 'assistant', content: reply };
          } else {
            copy.push({ role: 'assistant', content: reply });
          }
          return copy;
        });
      }
    } catch {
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
    <main className="flex-1 p-4 md:p-8 flex flex-col gap-6 h-[calc(100vh-8rem)] max-w-none lg:max-w-6xl mx-auto">
      <div className="text-center md:text-left">
        <h1 className="text-2xl md:text-3xl font-bold">Chat Support</h1>
        <p className="text-sm md:text-base opacity-80 mt-1">AI-powered support for your wellbeing journey</p>
      </div>
      <div className="flex-1 flex flex-col gap-4 min-h-0">
        <div className="flex-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-6 overflow-y-auto">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">💬</div>
              <p className="text-lg opacity-70">Welcome to your AI wellbeing assistant</p>
              <p className="text-sm opacity-50 mt-2">Share how you&apos;re feeling or ask for support</p>
            </div>
          )}
          <div className="space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[70%] px-4 py-3 rounded-lg text-sm ${m.role === 'user'
                    ? 'bg-blue-500 text-white rounded-br-none'
                    : 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 rounded-bl-none border border-slate-200 dark:border-slate-600'
                  }`}
                >
                  <div className="whitespace-pre-wrap leading-relaxed">{m.content}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 px-4 py-3 rounded-lg rounded-bl-none border border-slate-200 dark:border-slate-600 max-w-[70%]">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                    <span className="text-xs opacity-70">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
          <form
            className="flex gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
          >
            <div className="flex-1">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Share how you're feeling or ask for support..."
                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              disabled={!canSend}
              className="px-6 py-3 rounded-lg bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 disabled:cursor-not-allowed text-white font-medium transition-colors"
            >
              {loading ? 'Sending...' : 'Send'}
            </button>
          </form>
        </div>
      </div>
      <div className="text-sm opacity-70">
        Conversations are not stored. If you refresh, messages will be lost.
      </div>
    </main>
  );
}

type ChatMessage = { role: 'user' | 'assistant'; content: string };
