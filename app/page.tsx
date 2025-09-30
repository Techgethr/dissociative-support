'use client';

import { Authenticated, Unauthenticated } from 'convex/react';
import { useQuery } from 'convex/react';
import { api } from '../convex/_generated/api';
import Link from 'next/link';
import Sidebar from '../components/Sidebar';
import type { Id } from '../convex/_generated/dataModel';

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Authenticated>
        <div className="flex h-screen">
          <Sidebar />
          <AuthenticatedDashboard />
        </div>
      </Authenticated>
      <Unauthenticated>
        <UnauthenticatedLanding />
      </Unauthenticated>
    </div>
  );
}

function AuthenticatedDashboard() {
  const journalEntries = useQuery(api.myFunctions.listJournalEntries, { count: 1000 });

  // Calcular métricas básicas
  const totalEntries = journalEntries?.length ?? 0;
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const thisWeekEntries = journalEntries?.filter((entry: { createdAt: number; mood: number; note: string; id: Id<'journals'> }) => {
    const entryDate = new Date(entry.createdAt);
    return entryDate >= weekAgo;
  }).length ?? 0;

  const avgMood = journalEntries && journalEntries.length > 0
    ? Math.round(journalEntries.reduce((sum: number, entry: { createdAt: number; mood: number; note: string; id: Id<'journals'> }) => sum + entry.mood, 0) / journalEntries.length)
    : 0;

  return (
    <main className="flex-1 p-4 md:p-8 flex flex-col gap-6 max-w-none lg:max-w-5xl xl:max-w-6xl mx-auto overflow-y-auto">
      <div className="text-center md:text-left">
        <h1 className="text-2xl md:text-3xl font-bold">Welcome back to Dissociative Support</h1>
        <p className="text-sm md:text-base opacity-80 mt-1">Your personal space for wellbeing tracking and support</p>
      </div>

      {/* Métricas básicas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-lg text-center">
          <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{totalEntries}</div>
          <div className="text-sm opacity-80">Total Journal Entries</div>
        </div>
        <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-lg text-center">
          <div className="text-3xl font-bold text-green-600 dark:text-green-400">{thisWeekEntries}</div>
          <div className="text-sm opacity-80">This Week</div>
        </div>
        <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-lg text-center">
          <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{avgMood}/10</div>
          <div className="text-sm opacity-80">Average Mood</div>
        </div>
      </div>

      {/* Secciones de funcionalidades */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <FeatureSection
          title="📔 Daily Journal"
          description="Track your daily mood and feelings in a private, secure space. Monitor your wellbeing patterns over time."
          benefits={[
            "Private and secure mood tracking",
            "Historical data analysis",
            "Pattern recognition",
            "Emotional awareness building"
          ]}
          buttonText="Go to Journal"
          buttonHref="/journal"
          color="blue"
        />

        <FeatureSection
          title="💬 Support Chat"
          description="Connect with supportive conversations and resources when you need them most."
          benefits={[
            "24/7 availability",
            "AI-powered support",
            "Resource recommendations",
            "Crisis intervention tools"
          ]}
          buttonText="Start Chat"
          buttonHref="/chat"
          color="purple"
        />

        <FeatureSection
          title="👥 Emergency Contacts"
          description="Set up trusted contacts who can be notified when you need support or during difficult moments."
          benefits={[
            "Quick emergency notifications",
            "Trusted support network",
            "Customizable alert levels",
            "Privacy-first approach"
          ]}
          buttonText="Manage Contacts"
          buttonHref="/contacts"
          color="red"
        />

        <FeatureSection
          title="🗻 Grounding Techniques"
          description="Learn 5-4-3-2-1 and other techniques to help you stay present during difficult moments."
          benefits={[
            "5-4-3-2-1 grounding method",
            "Physical grounding exercises",
            "Mental grounding techniques",
            "Quick anxiety reduction"
          ]}
          buttonText="Practice Grounding"
          buttonHref="/grounding"
          color="green"
        />

        <FeatureSection
          title="🫁 Breathing Exercises"
          description="Guided breathing techniques including box breathing and 4-7-8 method for stress reduction."
          benefits={[
            "Interactive breathing guide",
            "Box breathing (4-4-4-4)",
            "4-7-8 breathing technique",
            "Diaphragmatic breathing"
          ]}
          buttonText="Start Breathing"
          buttonHref="/breathing"
          color="blue"
        />

        <FeatureSection
          title="🎯 Focus Training"
          description="Build concentration skills with mindful observation and meditation practices."
          benefits={[
            "Mindful observation exercises",
            "Breath counting meditation",
            "Body scan techniques",
            "Single-pointed concentration"
          ]}
          buttonText="Train Focus"
          buttonHref="/focus"
          color="purple"
        />

        <FeatureSection
          title="🧘 Stress Reduction"
          description="Comprehensive stress management with progressive muscle relaxation and cognitive techniques."
          benefits={[
            "Progressive muscle relaxation",
            "Visualization techniques",
            "Cognitive reframing",
            "Autogenic training"
          ]}
          buttonText="Reduce Stress"
          buttonHref="/stress"
          color="yellow"
        />
      </div>

      {/* Acciones rápidas */}
      <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/journal" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors">
            New Journal Entry
          </Link>
          <Link href="/contacts" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition-colors">
            Add Emergency Contact
          </Link>
          <Link href="/grounding" className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-md transition-colors">
            Grounding Exercise
          </Link>
          <Link href="/breathing" className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md transition-colors">
            Breathing Exercise
          </Link>
          <Link href="/focus" className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md transition-colors">
            Focus Training
          </Link>
          <Link href="/stress" className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-md transition-colors">
            Stress Relief
          </Link>
        </div>
      </div>
    </main>
  );
}

function FeatureSection({ title, description, benefits, buttonText, buttonHref, color }: {
  title: string;
  description: string;
  benefits: string[];
  buttonText: string;
  buttonHref: string;
  color: string;
}) {
  const colorClasses = {
    blue: 'border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/20',
    green: 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/20',
    purple: 'border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/20',
    red: 'border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20',
  };

  const buttonClasses = {
    blue: 'bg-blue-500 hover:bg-blue-600',
    green: 'bg-green-500 hover:bg-green-600',
    purple: 'bg-purple-500 hover:bg-purple-600',
    red: 'bg-red-500 hover:bg-red-600',
  };

  return (
    <div className={`p-6 rounded-lg border ${colorClasses[color as keyof typeof colorClasses]} transition-colors`}>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="mb-4 opacity-90">{description}</p>
      <ul className="list-disc pl-6 mb-6 space-y-1">
        {benefits.map((benefit, index) => (
          <li key={index} className="text-sm opacity-80">{benefit}</li>
        ))}
      </ul>
      <Link
        href={buttonHref}
        className={`text-white px-4 py-2 rounded-md transition-colors ${buttonClasses[color as keyof typeof buttonClasses]}`}
      >
        {buttonText}
      </Link>
    </div>
  );
}

function UnauthenticatedLanding() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-8 py-16">
        {/* Header con botones de registro/login */}
        <div className="flex justify-end mb-8">
          <div className="flex gap-3">
            <a
              href="/sign-in"
              className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500 px-4 py-2 rounded-md text-sm transition-colors"
            >
              Sign In
            </a>
            <a
              href="/sign-up"
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition-all"
            >
              Create Free Account
            </a>
          </div>
        </div>

        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Dissociative Support
          </h1>
          <p className="text-xl opacity-80 max-w-2xl mx-auto mb-8">
            A supportive space for people with dissociative disorders to track their wellbeing,
            find grounding techniques, and access support when needed.
          </p>

          {/* Sección Get Started centrada */}
          <div className="max-w-md mx-auto">
            <h2 className="text-2xl font-semibold mb-4">Get Started Today</h2>
            <p className="mb-6 opacity-80">
              Join thousands of people who are taking control of their wellbeing journey.
              Start with a free account and begin tracking your progress today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/sign-up"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-lg text-center font-semibold transition-all transform hover:scale-105"
              >
                Create Free Account
              </a>
              <a
                href="/sign-in"
                className="border-2 border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500 px-8 py-3 rounded-lg text-center transition-colors"
              >
                Sign In
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">Understanding Dissociative Disorders</h2>
              <p className="mb-4">
                Dissociative disorders involve experiencing a disconnection between thoughts, memories,
                feelings, actions, or sense of identity. These conditions can significantly impact daily life,
                making it challenging to maintain consistent awareness and functioning.
              </p>
              <p className="mb-4">
                Common experiences include dissociation episodes, memory gaps, identity confusion,
                and difficulty staying present in the moment. These challenges often develop as coping
                mechanisms for trauma or overwhelming stress.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">How This App Helps</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">1</div>
                  <div>
                    <h3 className="font-semibold">Daily Journal Tracking</h3>
                    <p className="opacity-80">Monitor mood patterns and identify triggers through consistent journaling.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold">2</div>
                  <div>
                    <h3 className="font-semibold">Grounding Techniques</h3>
                    <p className="opacity-80">Learn 5-4-3-2-1 and other techniques to stay present during difficult moments.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-semibold">3</div>
                  <div>
                    <h3 className="font-semibold">Breathing Exercises</h3>
                    <p className="opacity-80">Guided breathing techniques including box breathing and 4-7-8 method for stress reduction.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-semibold">4</div>
                  <div>
                    <h3 className="font-semibold">Focus Training</h3>
                    <p className="opacity-80">Build concentration skills with mindful observation and meditation practices.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center text-white font-semibold">5</div>
                  <div>
                    <h3 className="font-semibold">Stress Reduction</h3>
                    <p className="opacity-80">Comprehensive stress management with progressive muscle relaxation and cognitive techniques.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-semibold">6</div>
                  <div>
                    <h3 className="font-semibold">Support Network</h3>
                    <p className="opacity-80">Set up emergency contacts and access 24/7 support when you need it most.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">Benefits of Using This Platform</h2>
              <div className="space-y-4">
                <div className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                  <h3 className="font-semibold mb-2">📊 Pattern Recognition</h3>
                  <p className="opacity-80 text-sm">Identify patterns in your mood and experiences to better understand your triggers and coping strategies.</p>
                </div>
                <div className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                  <h3 className="font-semibold mb-2">🛡️ Safe Space</h3>
                  <p className="opacity-80 text-sm">A private, judgment-free environment where you can express yourself freely and track your progress.</p>
                </div>
                <div className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                  <h3 className="font-semibold mb-2">🚨 Emergency Support</h3>
                  <p className="opacity-80 text-sm">Quick access to your support network when you need help, with customizable notification levels.</p>
                </div>
                <div className="p-4 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                  <h3 className="font-semibold mb-2">📱 Always Available</h3>
                  <p className="opacity-80 text-sm">Access your tools and resources whenever you need them, from any device, anywhere in the world.</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
