'use client';

import { Authenticated, Unauthenticated, useMutation, useQuery } from 'convex/react';
import React, { useState } from 'react';
import { api } from '../convex/_generated/api';
import Link from 'next/link';
import { useAuth } from '@workos-inc/authkit-nextjs/components';
import type { User } from '@workos-inc/node';

export default function Home() {
  const { user, signOut } = useAuth();

  return (
    <>
      <main className="p-8 flex flex-col gap-8">
        <h1 className="text-4xl font-bold">Welcome</h1>
        <Authenticated>
          <div className="flex flex-col gap-4">
            <p>Choose a section in the sidebar to get started.</p>
            <div className="flex gap-3">
              <a href="/journal" className="underline hover:no-underline">Go to Journal</a>
              <a href="/numbers" className="underline hover:no-underline">Go to Numbers</a>
            </div>
          </div>
        </Authenticated>
        <Unauthenticated>
          <SignInForm />
        </Unauthenticated>
      </main>
    </>
  );
}

function SignInForm() {
  return (
    <div className="flex flex-col gap-8 w-96 mx-auto">
      <p>Log in to see the numbers</p>
      <a href="/sign-in">
        <button className="bg-foreground text-background px-4 py-2 rounded-md">Sign in</button>
      </a>
      <a href="/sign-up">
        <button className="bg-foreground text-background px-4 py-2 rounded-md">Sign up</button>
      </a>
    </div>
  );
}

function JournalForm({ onSubmit }: { onSubmit: (mood: number, note: string) => Promise<void> }) {
  const [mood, setMood] = useState<number>(5);
  const [note, setNote] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="flex flex-col gap-2"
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

// Removed inline feature content; moved to dedicated pages

function ResourceCard({ title, description, href }: { title: string; description: string; href: string }) {
  return (
    <div className="flex flex-col gap-2 bg-slate-200 dark:bg-slate-800 p-4 rounded-md h-28 overflow-auto">
      <a href={href} className="text-sm underline hover:no-underline">
        {title}
      </a>
      <p className="text-xs">{description}</p>
    </div>
  );
}

function UserMenu({ user, onSignOut }: { user: User; onSignOut: () => void }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm">{user.email}</span>
      <button onClick={onSignOut} className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600">
        Sign out
      </button>
    </div>
  );
}
