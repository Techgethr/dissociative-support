'use client';

import { Authenticated } from 'convex/react';
import { useEffect, useRef, useState } from 'react';

export default function HomePage() {
  const notifiedRef = useRef(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  return (
    <main className="p-8 flex flex-col gap-4">
      <h1 className="text-3xl font-bold">Home</h1>
      <Authenticated>
        <div className="flex flex-col gap-2">
          <NotifyOnAuth
            onNotify={async () => {
              if (notifiedRef.current) return;
              notifiedRef.current = true;
              setStatus('sending');
              try {
                const res = await fetch('/api/notify-contacts', { method: 'POST' });
                if (!res.ok) throw new Error('Failed');
                setStatus('sent');
              } catch {
                setStatus('error');
              }
            }}
          />
          {status === 'sending' && <span className="text-xs opacity-70">Notifying contacts…</span>}
          {status === 'sent' && <span className="text-xs opacity-70">Contacts notified.</span>}
          {status === 'error' && <span className="text-xs text-red-600">Failed to notify contacts.</span>}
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

function NotifyOnAuth({ onNotify }: { onNotify: () => void }) {
  useEffect(() => {
    onNotify();
    // run once on mount per session
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}


