import { v } from 'convex/values';
import { query, mutation, action } from './_generated/server';
import { api } from './_generated/api';

// Write your Convex functions in any file inside this directory (`convex`).
// See https://docs.convex.dev/functions for more.

// You can read data from the database via a query:
export const listNumbers = query({
  // Validators for arguments.
  args: {
    count: v.number(),
  },

  // Query implementation.
  handler: async (ctx, args) => {
    //// Read the database as many times as you need here.
    //// See https://docs.convex.dev/database/reading-data.
    const numbers = await ctx.db
      .query('numbers')
      // Ordered by _creationTime, return most recent
      .order('desc')
      .take(args.count);
    return {
      viewer: (await ctx.auth.getUserIdentity())?.subject ?? null,
      numbers: numbers.reverse().map((number) => number.value),
    };
  },
});

// You can write data to the database via a mutation:
export const addNumber = mutation({
  // Validators for arguments.
  args: {
    value: v.number(),
  },

  // Mutation implementation.
  handler: async (ctx, args) => {
    //// Insert or modify documents in the database here.
    //// Mutations can also read from the database like queries.
    //// See https://docs.convex.dev/database/writing-data.

    const id = await ctx.db.insert('numbers', { value: args.value });

    console.log('Added new document with id:', id);
    // Optionally, return a value from your mutation.
    // return id;
  },
});

// Journal: list entries for the authenticated user (most recent first)
export const listJournalEntries = query({
  args: {
    count: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return [];
    }

    const docs = await ctx.db
      .query('journals')
      .withIndex('by_user', (q) => q.eq('userId', identity.subject))
      .order('desc')
      .take(args.count ?? 50);

    return docs.map((d) => ({ id: d._id, mood: d.mood, note: d.note, createdAt: d._creationTime }));
  },
});

// Journal: add entry (requires auth). mood 1-10, note text
export const addJournalEntry = mutation({
  args: {
    mood: v.number(),
    note: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error('Not authenticated');
    }

    const normalizedMood = Math.max(1, Math.min(10, Math.round(args.mood)));
    const trimmedNote = args.note.trim();

    await ctx.db.insert('journals', {
      userId: identity.subject,
      mood: normalizedMood,
      note: trimmedNote,
    });
  },
});

// You can fetch data from and send data to third-party APIs via an action:
export const myAction = action({
  // Validators for arguments.
  args: {
    first: v.number(),
    second: v.string(),
  },

  // Action implementation.
  handler: async (ctx, args) => {
    //// Use the browser-like `fetch` API to send HTTP requests.
    //// See https://docs.convex.dev/functions/actions#calling-third-party-apis-and-using-npm-packages.
    // const response = await ctx.fetch("https://api.thirdpartyservice.com");
    // const data = await response.json();

    //// Query data by running Convex queries.
    const data = await ctx.runQuery(api.myFunctions.listNumbers, {
      count: 10,
    });
    console.log(data);

    //// Write data by running Convex mutations.
    await ctx.runMutation(api.myFunctions.addNumber, {
      value: args.first,
    });
  },
});

// Contacts: list user's contacts
export const listContacts = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return [];
    const docs = await ctx.db
      .query('contacts')
      .withIndex('by_user', (q) => q.eq('userId', identity.subject))
      .order('desc')
      .take(100);
    return docs.map((d) => ({ id: d._id, name: d.name, email: d.email, createdAt: d._creationTime }));
  },
});

// Contacts: add a contact
export const addContact = mutation({
  args: {
    name: v.string(),
    email: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Not authenticated');

    const name = args.name.trim();
    const email = args.email.trim();
    if (!name) throw new Error('Name is required');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Valid email is required');

    await ctx.db.insert('contacts', {
      userId: identity.subject,
      name,
      email,
    });
  },
});

// Contacts: update a contact (name/email), only owner can update
export const updateContact = mutation({
  args: {
    id: v.id('contacts'),
    name: v.optional(v.string()),
    email: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Not authenticated');

    const existing = await ctx.db.get(args.id);
    if (!existing || existing.userId !== identity.subject) throw new Error('Not found');

    const patch: { name?: string; email?: string } = {};
    if (args.name !== undefined) {
      const n = args.name.trim();
      if (!n) throw new Error('Name is required');
      patch.name = n;
    }
    if (args.email !== undefined) {
      const e = args.email.trim();
      if (!e || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) throw new Error('Valid email is required');
      patch.email = e;
    }
    if (Object.keys(patch).length === 0) return;
    await ctx.db.patch(args.id, patch);
  },
});

// Contacts: delete a contact, only owner can delete
export const deleteContact = mutation({
  args: { id: v.id('contacts') },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error('Not authenticated');
    const existing = await ctx.db.get(args.id);
    if (!existing || existing.userId !== identity.subject) throw new Error('Not found');
    await ctx.db.delete(args.id);
  },
});
