'use client';

import { Authenticated, Unauthenticated } from 'convex/react';
import React from 'react';

export default function Landing() {
  return (
    <>
      <main className="p-8 flex flex-col gap-8">
        <h1 className="text-4xl font-bold">Welcome to Dissociative Support</h1>
        <Authenticated>
          <RedirectToHome />
        </Authenticated>
        <Unauthenticated>
          <LandingContent />
        </Unauthenticated>
      </main>
    </>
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

function RedirectToHome() {
  if (typeof window !== 'undefined') {
    window.location.replace('/home');
  }
  return <div className="text-sm opacity-70">Redirecting...</div>;
}

function LandingContent() {
  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <p className="text-lg">A supportive space for people with dissociative disorders.</p>
      <ul className="list-disc pl-6 text-sm">
        <li>Private daily journal to track mood and feelings.</li>
        <li>Simple tools to reflect and monitor your wellbeing over time.</li>
        <li>Secure authentication powered by WorkOS.</li>
      </ul>
      <div className="flex gap-3">
        <a href="/sign-in" className="bg-foreground text-background px-4 py-2 rounded-md">Sign in</a>
        <a href="/sign-up" className="px-4 py-2 rounded-md border border-slate-300 dark:border-slate-700">Sign up</a>
      </div>
      <div className="flex gap-2">
        <ResourceCard
          title="Convex docs"
          description="Read comprehensive documentation for all Convex features."
          href="https://docs.convex.dev/home"
        />
        <ResourceCard
          title="Community"
          description="Join the community to ask questions and share."
          href="https://www.convex.dev/community"
        />
      </div>
    </div>
  );
}
