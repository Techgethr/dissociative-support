'use client';

import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import React, { useState } from 'react';

export default function JournalPage() {
  const entries = useQuery(api.myFunctions.listJournalEntries, { count: 50 });
  const addJournal = useMutation(api.myFunctions.addJournalEntry);

  return (
    <main className="p-8 flex flex-col gap-6 max-w-2xl">
      <h1 className="text-3xl font-bold">Journal</h1>
      <JournalForm
        onSubmit={async (mood: number, note: string) => {
          await addJournal({ mood, note });
        }}
      />
      <div className="flex flex-col gap-3">
        {entries === undefined ? (
          <span className="text-sm opacity-70">Loading entries...</span>
        ) : entries.length === 0 ? (
          <span className="text-sm">No entries yet.</span>
        ) : (
          entries.map((e: any) => (
            <div key={String(e.id)} className="bg-slate-200 dark:bg-slate-800 rounded p-4">
              <div className="text-sm">Mood: {e.mood} / 10</div>
              <div className="text-sm whitespace-pre-wrap">{e.note}</div>
              <div className="text-xs opacity-70">{new Date(e.createdAt).toLocaleString()}</div>
            </div>
          ))
        )}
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
      className="flex flex-col gap-2 bg-slate-200 dark:bg-slate-800 p-4 rounded-md"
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
        } catch (err) {
          setError('Failed to save entry. Please try again.');
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <label className="text-sm font-medium">Mood (1-10)</label>
      <input
        type="number"
        min={1}
        max={10}
        value={mood}
        onChange={(e) => setMood(Number(e.target.value))}
        className="px-2 py-1 rounded border border-slate-300 bg-white text-black"
      />
      <label className="text-sm font-medium">How do you feel?</label>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={3}
        className="px-2 py-1 rounded border border-slate-300 bg-white text-black"
        placeholder="Write anything you'd like to share..."
      />
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <button
        type="submit"
        disabled={submitting}
        className="bg-foreground text-background text-sm px-3 py-2 rounded-md self-start disabled:opacity-60"
      >
        {submitting ? 'Saving...' : 'Save entry'}
      </button>
    </form>
  );
}


