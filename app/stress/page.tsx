'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function StressPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const techniques = [
    {
      id: 1,
      title: 'Progressive Muscle Relaxation',
      category: 'physical',
      description: 'Systematically tense and release muscle groups to reduce physical tension.',
      instructions: [
        'Start with your toes - tense for 5 seconds, then release',
        'Move up to calves, thighs, glutes, abdomen, chest, arms, neck, and face',
        'Hold each muscle group for 5 seconds, then release for 10 seconds',
        'Notice the difference between tension and relaxation'
      ],
      duration: '10-15 minutes'
    },
    {
      id: 2,
      title: 'Visualization',
      category: 'mental',
      description: 'Use mental imagery to transport yourself to a peaceful, calming place.',
      instructions: [
        'Close your eyes and take deep breaths',
        'Imagine a peaceful place (beach, forest, mountain)',
        'Engage all your senses - what do you see, hear, smell, feel?',
        'Stay in this place for 5-10 minutes',
        'When ready, slowly return to the present moment'
      ],
      duration: '5-10 minutes'
    },
    {
      id: 3,
      title: 'Gratitude Practice',
      category: 'emotional',
      description: 'Shift focus from stress to appreciation and positive aspects of life.',
      instructions: [
        'Think of 3 things you\'re grateful for today',
        'Write down why each thing matters to you',
        'Think of people who make your life better',
        'Consider small daily blessings you might overlook',
        'End with one thing you appreciate about yourself'
      ],
      duration: '5 minutes'
    },
    {
      id: 4,
      title: 'Autogenic Training',
      category: 'physical',
      description: 'Use self-suggestion to create physical sensations of warmth and heaviness.',
      instructions: [
        'Sit or lie comfortably with eyes closed',
        'Repeat mentally: "My arms are heavy and warm"',
        'Feel the heaviness and warmth spreading',
        'Move through: arms, legs, abdomen, forehead, chest',
        'Practice for 10-15 minutes daily'
      ],
      duration: '10-15 minutes'
    },
    {
      id: 5,
      title: 'Cognitive Reframing',
      category: 'mental',
      description: 'Change how you interpret stressful situations to reduce their impact.',
      instructions: [
        'Identify the stressful thought',
        'Ask: "Is this thought 100% true?"',
        'Consider alternative perspectives',
        'Ask: "What would I tell a friend in this situation?"',
        'Replace with a more balanced thought'
      ],
      duration: '5-10 minutes'
    },
    {
      id: 6,
      title: 'Mindful Movement',
      category: 'physical',
      description: 'Gentle movement practices that combine awareness with physical activity.',
      instructions: [
        'Practice walking meditation - walk slowly, focus on each step',
        'Try gentle yoga poses with breath awareness',
        'Do simple stretching while noticing body sensations',
        'Move in ways that feel nourishing, not challenging',
        'Focus on how movement feels rather than achieving poses'
      ],
      duration: '10-20 minutes'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Techniques' },
    { id: 'physical', label: 'Physical' },
    { id: 'mental', label: 'Mental' },
    { id: 'emotional', label: 'Emotional' }
  ];

  const filteredTechniques = selectedCategory === 'all'
    ? techniques
    : techniques.filter(technique => technique.category === selectedCategory);

  return (
    <main className="p-8 flex flex-col gap-8 max-w-6xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">🧘 Stress Reduction</h1>
        <p className="text-lg opacity-80">
          Comprehensive techniques to reduce stress, anxiety, and promote inner peace
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-md transition-colors ${
              selectedCategory === category.id
                ? 'bg-blue-500 text-white'
                : 'bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Techniques Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTechniques.map((technique) => (
          <div key={technique.id} className="bg-slate-100 dark:bg-slate-800 p-6 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <span className={`px-2 py-1 text-xs rounded-full ${
                technique.category === 'physical' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                technique.category === 'mental' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
              }`}>
                {technique.category}
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-3">{technique.title}</h3>
            <p className="mb-4 opacity-90">{technique.description}</p>
            <div className="text-sm opacity-70 mb-4">
              <strong>Duration:</strong> {technique.duration}
            </div>
            <details className="mb-4">
              <summary className="cursor-pointer text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
                View Instructions
              </summary>
              <ol className="list-decimal pl-6 mt-3 space-y-1">
                {technique.instructions.map((instruction, index) => (
                  <li key={index} className="text-sm opacity-90">{instruction}</li>
                ))}
              </ol>
            </details>
          </div>
        ))}
      </div>

      {/* Additional Resources */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 p-8 rounded-lg">
        <h2 className="text-2xl font-semibold mb-6 text-center">Additional Stress Management Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🌱</span>
            </div>
            <h3 className="font-semibold mb-2">Nature Connection</h3>
            <p className="text-sm opacity-80">Spend time in nature, even if just looking at plants or trees</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🎵</span>
            </div>
            <h3 className="font-semibold mb-2">Music Therapy</h3>
            <p className="text-sm opacity-80">Listen to calming music or nature sounds</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">✍️</span>
            </div>
            <h3 className="font-semibold mb-2">Journaling</h3>
            <p className="text-sm opacity-80">Write down your thoughts and feelings to process them</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-2xl">🤝</span>
            </div>
            <h3 className="font-semibold mb-2">Social Support</h3>
            <p className="text-sm opacity-80">Talk to trusted friends or family members</p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/journal"
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-md inline-block transition-colors"
        >
          Reflect on Your Experience
        </Link>
      </div>
    </main>
  );
}
