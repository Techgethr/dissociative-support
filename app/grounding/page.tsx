'use client';

import React, { useState } from 'react';
import { Authenticated } from 'convex/react';
import Sidebar from '../../components/Sidebar';

export default function GroundingPage() {
  return (
    <Authenticated>
      <div className="flex h-screen">
        <Sidebar />
        <GroundingContent />
      </div>
    </Authenticated>
  );
}

function GroundingContent() {
  const [activeExercise, setActiveExercise] = useState<number | null>(null);

  const exercises = [
    {
      id: 1,
      title: '5-4-3-2-1 Grounding',
      description: 'A classic grounding technique that engages all five senses.',
      instructions: [
        'Name 5 things you can SEE',
        'Name 4 things you can TOUCH',
        'Name 3 things you can HEAR',
        'Name 2 things you can SMELL',
        'Name 1 thing you can TASTE'
      ],
      duration: '2-3 minutes'
    },
    {
      id: 2,
      title: 'Physical Grounding',
      description: 'Focus on physical sensations to bring yourself back to the present.',
      instructions: [
        'Feel your feet firmly on the ground',
        'Notice the texture of what you\'re sitting/standing on',
        'Clench and release your fists',
        'Notice the temperature of the air on your skin',
        'Feel the weight of your body'
      ],
      duration: '1-2 minutes'
    },
    {
      id: 3,
      title: 'Mental Grounding',
      description: 'Use mental exercises to detach from overwhelming emotions.',
      instructions: [
        'Count backwards from 100 by 7s',
        'Name all the countries you can think of',
        'List 10 animals in alphabetical order',
        'Recite the alphabet backwards',
        'Name 5 movies you\'ve seen recently'
      ],
      duration: '3-5 minutes'
    }
  ];

  return (
    <main className="flex-1 p-4 md:p-8 flex flex-col gap-8 max-w-none lg:max-w-5xl xl:max-w-6xl mx-auto overflow-y-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">🗻 Grounding Techniques</h1>
        <p className="text-lg opacity-80">
          Simple, effective techniques to help you stay present and connected to the moment
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exercises.map((exercise) => (
          <div key={exercise.id} className="bg-slate-100 dark:bg-slate-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">{exercise.title}</h3>
            <p className="mb-4 opacity-90">{exercise.description}</p>
            <div className="text-sm opacity-70 mb-3">
              <strong>Duration:</strong> {exercise.duration}
            </div>
            <button
              onClick={() => setActiveExercise(activeExercise === exercise.id ? null : exercise.id)}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md transition-colors"
            >
              {activeExercise === exercise.id ? 'Hide Instructions' : 'Show Instructions'}
            </button>

            {activeExercise === exercise.id && (
              <div className="mt-4 p-4 bg-white dark:bg-slate-700 rounded-md">
                <h4 className="font-semibold mb-2">Instructions:</h4>
                <ol className="list-decimal pl-6 space-y-1">
                  {exercise.instructions.map((instruction, index) => (
                    <li key={index} className="text-sm opacity-90">{instruction}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">💡 Tips for Success</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold mb-2">When to Use Grounding</h3>
            <ul className="list-disc pl-6 space-y-1 text-sm opacity-80">
              <li>When feeling overwhelmed or anxious</li>
              <li>During dissociation episodes</li>
              <li>When memories feel too intense</li>
              <li>When you need to recenter yourself</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Practice Regularly</h3>
            <ul className="list-disc pl-6 space-y-1 text-sm opacity-80">
              <li>Practice when you&apos;re feeling calm too</li>
              <li>Keep a grounding object nearby</li>
              <li>Combine techniques as needed</li>
              <li>Be patient with yourself</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
