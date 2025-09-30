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
      <header className="sticky top-0 z-10 bg-background p-4 border-b-2 border-slate-200 dark:border-slate-800 flex flex-row justify-between items-center">
        Convex + Next.js + WorkOS
        {user && <UserMenu user={user} onSignOut={signOut} />}
      </header>
      <main className="p-8 flex flex-col gap-8">
        <h1 className="text-4xl font-bold text-center">Convex + Next.js + WorkOS</h1>
        <Authenticated>
          <Content />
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

function Content() {
  const { viewer, numbers } =
    useQuery(api.myFunctions.listNumbers, {
      count: 10,
    }) ?? {};
  const addNumber = useMutation(api.myFunctions.addNumber);
  const journalEntries = useQuery(api.myFunctions.listJournalEntries, { count: 20 }) ?? [];
  const addJournal = useMutation(api.myFunctions.addJournalEntry);

  if (viewer === undefined || numbers === undefined) {
    return <div className="mx-auto"></div>;
  }

  return (
    <div className="flex flex-col gap-8 max-w-lg mx-auto">
      <p>Welcome {viewer ?? 'Anonymous'}!</p>
      <p>
        Click the button below and open this page in another window - this data is persisted in the Convex cloud
        database!
      </p>
      <p>
        <button
          className="bg-foreground text-background text-sm px-4 py-2 rounded-md"
          onClick={() => {
            void addNumber({ value: Math.floor(Math.random() * 10) });
          }}
        >
          Add a random number
        </button>
      </p>
      <p>Numbers: {numbers?.length === 0 ? 'Click the button!' : (numbers?.join(', ') ?? '...')}</p>

      <div className="flex flex-col gap-2 bg-slate-200 dark:bg-slate-800 p-4 rounded-md">
        <h2 className="text-lg font-bold">Daily Journal</h2>
        <JournalForm
          onSubmit={async (mood: number, note: string) => {
            await addJournal({ mood, note });
          }}
        />
        <div className="flex flex-col gap-2">
          {journalEntries.length === 0 ? (
            <span className="text-sm">No entries yet.</span>
          ) : (
            journalEntries.map((e: any) => (
              <div key={String(e.id)} className="bg-white dark:bg-slate-900 rounded p-3">
                <div className="text-sm">Mood: {e.mood} / 10</div>
                <div className="text-sm whitespace-pre-wrap">{e.note}</div>
                <div className="text-xs opacity-70">
                  {new Date(e.createdAt).toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <p>
        Edit{' '}
        <code className="text-sm font-bold font-mono bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded-md">
          convex/myFunctions.ts
        </code>{' '}
        to change your backend
      </p>
      <p>
        Edit{' '}
        <code className="text-sm font-bold font-mono bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded-md">
          app/page.tsx
        </code>{' '}
        to change your frontend
      </p>
      <p>
        See the{' '}
        <Link href="/server" className="underline hover:no-underline">
          /server route
        </Link>{' '}
        for an example of loading data in a server component
      </p>
      <div className="flex flex-col">
        <p className="text-lg font-bold">Useful resources:</p>
        <div className="flex gap-2">
          <div className="flex flex-col gap-2 w-1/2">
            <ResourceCard
              title="Convex docs"
              description="Read comprehensive documentation for all Convex features."
              href="https://docs.convex.dev/home"
            />
            <ResourceCard
              title="Stack articles"
              description="Learn about best practices, use cases, and more from a growing
            collection of articles, videos, and walkthroughs."
              href="https://www.typescriptlang.org/docs/handbook/2/basic-types.html"
            />
          </div>
          <div className="flex flex-col gap-2 w-1/2">
            <ResourceCard
              title="Templates"
              description="Browse our collection of templates to get started quickly."
              href="https://www.convex.dev/templates"
            />
            <ResourceCard
              title="Discord"
              description="Join our developer community to ask questions, trade tips & tricks,
            and show off your projects."
              href="https://www.convex.dev/community"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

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
