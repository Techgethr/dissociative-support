'use client';

import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

export default function NumbersPage() {
  const data = useQuery(api.myFunctions.listNumbers, { count: 10 });
  const addNumber = useMutation(api.myFunctions.addNumber);

  const viewer = data?.viewer;
  const numbers = data?.numbers ?? [];

  return (
    <main className="p-8 flex flex-col gap-6 max-w-2xl">
      <h1 className="text-3xl font-bold">Numbers</h1>
      <div className="flex items-center gap-3">
        <button
          className="bg-foreground text-background text-sm px-4 py-2 rounded-md"
          onClick={() => {
            void addNumber({ value: Math.floor(Math.random() * 10) });
          }}
        >
          Add a random number
        </button>
        <span className="text-sm opacity-80">Welcome {viewer ?? 'Anonymous'}</span>
      </div>
      <div className="bg-slate-200 dark:bg-slate-800 rounded p-4">
        {data === undefined ? (
          <div className="text-sm opacity-70">Loading numbers...</div>
        ) : numbers.length === 0 ? (
          <div>Click the button!</div>
        ) : (
          <div>Numbers: {numbers.join(', ')}</div>
        )}
      </div>
    </main>
  );
}


