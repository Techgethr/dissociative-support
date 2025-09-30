'use client';

import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import React, { useState } from 'react';
import { Authenticated } from 'convex/react';
import Sidebar from '../../components/Sidebar';
import type { Id } from '../../convex/_generated/dataModel';

export default function ContactsPage() {
  return (
    <Authenticated>
      <div className="flex h-screen">
        <Sidebar />
        <ContactsContent />
      </div>
    </Authenticated>
  );
}

function ContactsContent() {
  const contacts = useQuery(api.myFunctions.listContacts);
  const add = useMutation(api.myFunctions.addContact);
  const update = useMutation(api.myFunctions.updateContact);
  const remove = useMutation(api.myFunctions.deleteContact);

  return (
    <main className="flex-1 p-4 md:p-8 flex flex-col gap-6 max-w-none lg:max-w-5xl xl:max-w-6xl mx-auto overflow-y-auto">
      <div className="text-center md:text-left">
        <h1 className="text-2xl md:text-3xl font-bold">Emergency Contacts</h1>
        <p className="text-sm md:text-base opacity-80 mt-1">Manage your trusted support network</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="lg:col-span-1">
          <ContactForm onSubmit={async (name, email) => { await add({ name, email }); }} />
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 h-fit">
            <h2 className="text-xl font-semibold mb-4">Your Contacts</h2>
            <div className="space-y-3">
              {contacts === undefined ? (
                <span className="text-sm opacity-70">Loading contacts...</span>
              ) : contacts.length === 0 ? (
                <span className="text-sm">No contacts yet.</span>
              ) : (
                contacts.map((c: { id: Id<'contacts'>; name: string; email: string; createdAt: number }) => (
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
          </div>
        </div>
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
      className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 shadow-sm"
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
        } catch {
          setError('Failed to add contact. Please try again.');
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
          <span className="text-xl">👥</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Add Emergency Contact</h3>
          <p className="text-sm opacity-70">Someone you trust who can help when needed</p>
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Enter contact name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Enter email address"
          />
        </div>
        {error && <div className="text-red-600 dark:text-red-400 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-md border border-red-200 dark:border-red-800">{error}</div>}
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 disabled:from-green-300 disabled:to-blue-400 text-white py-3 px-6 rounded-lg transition-all font-medium disabled:cursor-not-allowed transform hover:scale-[1.02] disabled:transform-none"
        >
          {submitting ? '💾 Adding Contact...' : '➕ Add Contact'}
        </button>
      </div>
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
    <div className="bg-white dark:bg-slate-700 rounded-lg p-4 shadow-sm border border-slate-200 dark:border-slate-600">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          {isEditing ? (
            <div className="space-y-3">
              <input
                value={n}
                onChange={(ev) => setN(ev.target.value)}
                className="w-full px-3 py-2 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                placeholder="Contact name"
              />
              <input
                value={e}
                onChange={(ev) => setE(ev.target.value)}
                type="email"
                className="w-full px-3 py-2 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100"
                placeholder="Email address"
              />
              {error && <div className="text-red-600 dark:text-red-400 text-sm">{error}</div>}
            </div>
          ) : (
            <div>
              <div className="font-medium text-slate-900 dark:text-slate-100">{name}</div>
              <div className="text-sm opacity-80 text-slate-600 dark:text-slate-400">{email}</div>
              <div className="text-xs opacity-60 mt-1">Added {new Date(createdAt).toLocaleDateString()}</div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 ml-4">
          {isEditing ? (
            <>
              <button
                className="text-xs px-3 py-1 rounded-md bg-green-500 text-white hover:bg-green-600 disabled:opacity-60"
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
                className="text-xs px-3 py-1 rounded-md border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800"
                disabled={busy}
                onClick={() => { setN(name); setE(email); setIsEditing(false); }}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                className="text-xs px-3 py-1 rounded-md border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800"
                onClick={() => setIsEditing(true)}
              >
                Edit
              </button>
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
    </div>
  );
}
