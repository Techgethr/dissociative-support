'use client';

import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import React, { useState } from 'react';
import type { Id } from '../../convex/_generated/dataModel';

export default function ContactsPage() {
  const contacts = useQuery(api.myFunctions.listContacts);
  const add = useMutation(api.myFunctions.addContact);
  const update = useMutation(api.myFunctions.updateContact);
  const remove = useMutation(api.myFunctions.deleteContact);

  return (
    <main className="p-8 flex flex-col gap-6 max-w-2xl">
      <h1 className="text-3xl font-bold">Contacts</h1>
      <ContactForm onSubmit={async (name, email) => { await add({ name, email }); }} />
      <div className="flex flex-col gap-2 bg-slate-200 dark:bg-slate-800 p-4 rounded-md">
        {contacts === undefined ? (
          <span className="text-sm opacity-70">Loading contacts...</span>
        ) : contacts.length === 0 ? (
          <span className="text-sm">No contacts yet.</span>
        ) : (
          contacts.map((c: any) => (
            <EditableContact
              key={String(c.id)}
              id={c.id}
              name={c.name}
              email={c.email}
              createdAt={c.createdAt}
              onSave={async (id, name, email) => { await update({ id, name, email }); }}
              onDelete={async (id) => { await remove({ id }); }}
            />
          ))
        )}
      </div>
    </main>
  );
}

function ContactForm({ onSubmit }: { onSubmit: (name: string, email: string) => Promise<void> }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="flex flex-col gap-2 bg-slate-200 dark:bg-slate-800 p-4 rounded-md"
      onSubmit={async (e) => {
        e.preventDefault();
        setError(null);
        const n = name.trim();
        const m = email.trim();
        if (!n) { setError('Name is required'); return; }
        if (!m || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) { setError('Valid email is required'); return; }
        setSubmitting(true);
        try {
          await onSubmit(n, m);
          setName('');
          setEmail('');
        } catch (err) {
          setError('Failed to add contact. Please try again.');
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <label className="text-sm font-medium">Name</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white text-black"
      />
      <label className="text-sm font-medium">Email</label>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white text-black"
      />
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <button type="submit" disabled={submitting} className="bg-foreground text-background text-sm px-3 py-2 rounded-md self-start disabled:opacity-60">
        {submitting ? 'Saving...' : 'Add contact'}
      </button>
    </form>
  );
}

function EditableContact({ id, name, email, createdAt, onSave, onDelete }: {
  id: Id<'contacts'>; name: string; email: string; createdAt: number;
  onSave: (id: Id<'contacts'>, name: string, email: string) => Promise<void>;
  onDelete: (id: Id<'contacts'>) => Promise<void>;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [n, setN] = useState(name);
  const [e, setE] = useState(email);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="flex items-center justify-between bg-white dark:bg-slate-900 rounded px-3 py-2">
      <div className="flex flex-col gap-1">
        {isEditing ? (
          <>
            <input value={n} onChange={(ev) => setN(ev.target.value)} className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700" />
            <input value={e} onChange={(ev) => setE(ev.target.value)} className="px-2 py-1 rounded border border-slate-300 dark:border-slate-700" />
            {error && <div className="text-red-600 text-xs">{error}</div>}
          </>
        ) : (
          <>
            <span className="text-sm font-medium">{name}</span>
            <span className="text-xs opacity-80">{email}</span>
          </>
        )}
        <span className="text-2xs opacity-60">{new Date(createdAt).toLocaleString()}</span>
      </div>
      <div className="flex items-center gap-2">
        {isEditing ? (
          <>
            <button
              className="text-xs px-3 py-1 rounded-md bg-foreground text-background disabled:opacity-60"
              disabled={busy}
              onClick={async () => {
                setError(null);
                if (!n.trim()) { setError('Name is required'); return; }
                if (!e.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim())) { setError('Valid email is required'); return; }
                setBusy(true);
                try {
                  await onSave(id, n.trim(), e.trim());
                  setIsEditing(false);
                } catch {
                  setError('Failed to save');
                } finally {
                  setBusy(false);
                }
              }}
            >
              Save
            </button>
            <button
              className="text-xs px-3 py-1 rounded-md border border-slate-300 dark:border-slate-700"
              disabled={busy}
              onClick={() => { setN(name); setE(email); setIsEditing(false); }}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button className="text-xs px-3 py-1 rounded-md border border-slate-300 dark:border-slate-700" onClick={() => setIsEditing(true)}>Edit</button>
            <button
              className="text-xs px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600"
              onClick={async () => {
                if (!confirm('Are you sure you want to delete this contact?')) return;
                setBusy(true);
                try {
                  await onDelete(id);
                } finally {
                  setBusy(false);
                }
              }}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}


