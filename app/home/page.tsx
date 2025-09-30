'use client';

import { Authenticated } from 'convex/react';

// Función auxiliar para redirigir si es necesario
export default function HomePage() {
  return (
    <main className="p-8 flex flex-col gap-4">
      <h1 className="text-3xl font-bold">Home</h1>
      <Authenticated>
        <div className="flex flex-col gap-2">
          <p>Choose a section in the sidebar to get started.</p>
          <div className="flex gap-3">
            <a href="/journal" className="underline hover:no-underline">Go to Journal</a>
            <a href="/numbers" className="underline hover:no-underline">Go to Numbers</a>
          </div>
        </div>
      </Authenticated>
    </main>
  );
}
