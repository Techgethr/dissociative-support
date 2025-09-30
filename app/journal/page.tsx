'use client';

import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import React, { useState } from 'react';
import { Authenticated } from 'convex/react';
import Sidebar from '../../components/Sidebar';
import type { Id } from '../../convex/_generated/dataModel';

export default function JournalPage() {
  return (
    <Authenticated>
      <div className="flex h-screen">
        <Sidebar />
        <JournalContent />
      </div>
    </Authenticated>
  );
}

function JournalContent() {
  const entries = useQuery(api.myFunctions.listJournalEntries, { count: 50 });
  const addJournal = useMutation(api.myFunctions.addJournalEntry);

  return (
    <main className="flex-1 p-4 md:p-8 flex flex-col gap-6 max-w-none lg:max-w-5xl xl:max-w-6xl mx-auto overflow-y-auto">
      <div className="text-center md:text-left">
        <h1 className="text-2xl md:text-3xl font-bold">Journal</h1>
        <p className="text-sm md:text-base opacity-80 mt-1">Track your daily mood and wellbeing journey</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 order-2 lg:order-1">
          <JournalForm
            onSubmit={async (mood: number, note: string) => {
              await addJournal({ mood, note });
            }}
          />
        </div>
        <div className="lg:col-span-2 order-1 lg:order-2">
          <div className="bg-white dark:bg-slate-50 dark:border dark:border-slate-200 rounded-xl p-6 h-[600px] lg:h-[700px] overflow-y-auto shadow-sm">
            <div className="sticky top-0 bg-white dark:bg-slate-50 pb-4 mb-6 border-b border-slate-200 dark:border-slate-300 z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <span className="text-xl">📚</span>
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Your Journal Entries</h2>
                  <p className="text-sm opacity-70">Track your wellbeing journey over time</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4 mt-4">
              {entries === undefined ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4 animate-pulse">📔</div>
                  <span className="text-lg opacity-70">Loading your journal entries...</span>
                </div>
              ) : entries.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">✨</div>
                  <span className="text-lg opacity-70">No journal entries yet.</span>
                  <p className="text-sm opacity-50 mt-2">Start by writing your first entry in the form!</p>
                </div>
              ) : (
                entries.map((e: { id: Id<'journals'>; mood: number; note: string; createdAt: number }) => (
                  <div key={String(e.id)} className="bg-slate-100 dark:bg-slate-800 rounded-lg p-6 hover:shadow-lg transition-all duration-200 hover:scale-[1.01] border border-slate-200 dark:border-slate-700 group">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium">Mood: {e.mood} / 10</span>
                        <div className="flex gap-1">
                          {Array.from({ length: 10 }, (_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full transition-colors ${i < e.mood ? 'bg-yellow-400 group-hover:bg-yellow-500' : 'bg-slate-300 dark:bg-slate-600'}`}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="text-xs opacity-60">{new Date(e.createdAt).toLocaleString()}</div>
                    </div>
                    <div className="text-sm whitespace-pre-wrap leading-relaxed">{e.note}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function JournalForm({ onSubmit }: { onSubmit: (mood: number, note: string) => Promise<void> }) {
  const [mood, setMood] = useState<number>(5);
  const [note, setNote] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 shadow-sm"
      onSubmit={async (e) => {
        e.preventDefault();
        setError(null);
        const m = Math.max(1, Math.min(10, Math.round(mood)));
        if (!note.trim()) {
          setError('Please enter how you feel.');
          return;
        }
        setSubmitting(true);
        try {
          await onSubmit(m, note.trim());
          setNote('');
          setMood(5);
        } catch {
          setError('Failed to save entry. Please try again.');
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
          <span className="text-xl">📝</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold">New Journal Entry</h3>
          <p className="text-sm opacity-70">How are you feeling today?</p>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Mood (1-10)</label>
        <div className="relative">
          <input
            type="number"
            min={1}
            max={10}
            value={mood}
            onChange={(e) => setMood(Number(e.target.value))}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-slate-500">
            /10
          </div>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">How do you feel?</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={6}
          className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 resize-vertical focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Write anything you'd like to share about your day, thoughts, or feelings..."
        />
      </div>
      {error && <div className="text-red-600 dark:text-red-400 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-md border border-red-200 dark:border-red-800">{error}</div>}
      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-blue-300 disabled:to-purple-300 text-white py-3 px-6 rounded-lg transition-all font-medium disabled:cursor-not-allowed transform hover:scale-[1.02] disabled:transform-none"
      >
        {submitting ? '💾 Saving Entry...' : '✨ Save Entry'}
      </button>
    </form>
  );
}
