'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function FocusPage() {
  const [currentExercise, setCurrentExercise] = useState<number | null>(null);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimerActive) {
      setIsTimerActive(false);
      alert('Time\'s up! Great job maintaining your focus.');
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timeLeft]);

  const exercises = [
    {
      id: 1,
      title: 'Mindful Observation',
      description: 'Practice focusing on a single object for an extended period.',
      duration: '5 minutes',
      instructions: [
        'Choose any object in your environment',
        'Focus all your attention on this object',
        'Notice every detail: color, texture, shape',
        'If your mind wanders, gently bring it back',
        'Continue for the full duration'
      ]
    },
    {
      id: 2,
      title: 'Breath Counting',
      description: 'Count your breaths to maintain focus and awareness.',
      duration: '10 minutes',
      instructions: [
        'Sit comfortably with your eyes closed',
        'Count each inhale and exhale: 1, 2, 3...',
        'When you reach 10, start over at 1',
        'If you lose count, simply start again',
        'Focus only on the counting and your breath'
      ]
    },
    {
      id: 3,
      title: 'Body Scan Meditation',
      description: 'Systematically focus attention on different parts of your body.',
      duration: '15 minutes',
      instructions: [
        'Lie down or sit comfortably',
        'Start at your toes and work upward',
        'Focus attention on each body part',
        'Notice any sensations without judgment',
        'Move slowly and methodically'
      ]
    },
    {
      id: 4,
      title: 'Single-Pointed Concentration',
      description: 'Maintain focus on a single point or sound.',
      duration: '8 minutes',
      instructions: [
        'Choose a focal point (candle flame, sound, etc.)',
        'Keep your attention fixed on this point',
        'When attention wanders, return gently',
        'Practice accepting distractions without frustration',
        'Build your concentration muscle gradually'
      ]
    }
  ];

  const startTimer = (minutes: number) => {
    setTimeLeft(minutes * 60);
    setIsTimerActive(true);
  };

  return (
    <main className="p-8 flex flex-col gap-8 max-w-4xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">🎯 Focus Training</h1>
        <p className="text-lg opacity-80">
          Build your concentration and attention skills with targeted exercises
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Concentration Exercises</h2>
          {exercises.map((exercise) => (
            <div key={exercise.id} className="bg-slate-100 dark:bg-slate-800 p-6 rounded-lg">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-xl font-semibold">{exercise.title}</h3>
                  <p className="opacity-90 mt-1">{exercise.description}</p>
                </div>
                <span className="text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                  {exercise.duration}
                </span>
              </div>

              <button
                onClick={() => setCurrentExercise(currentExercise === exercise.id ? null : exercise.id)}
                className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm underline mb-3"
              >
                {currentExercise === exercise.id ? 'Hide Instructions' : 'Show Instructions'}
              </button>

              {currentExercise === exercise.id && (
                <div className="mb-4">
                  <ol className="list-decimal pl-6 space-y-1">
                    {exercise.instructions.map((instruction, index) => (
                      <li key={index} className="text-sm opacity-90">{instruction}</li>
                    ))}
                  </ol>
                  <button
                    onClick={() => startTimer(parseInt(exercise.duration))}
                    className="mt-3 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm transition-colors"
                  >
                    Start {exercise.duration} Timer
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-4">🕒 Focus Timer</h3>
            {isTimerActive ? (
              <div>
                <div className="text-5xl font-bold text-blue-600 mb-4">
                  {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </div>
                <p className="mb-4 opacity-80">Stay focused!</p>
                <button
                  onClick={() => setIsTimerActive(false)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors"
                >
                  Stop Timer
                </button>
              </div>
            ) : (
              <div>
                <p className="mb-4 opacity-80">Choose an exercise and start your timer</p>
                <div className="grid grid-cols-2 gap-2">
                  {[5, 10, 15, 20].map(minutes => (
                    <button
                      key={minutes}
                      onClick={() => startTimer(minutes)}
                      className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded-md text-sm transition-colors"
                    >
                      {minutes} min
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">🧠 Focus Benefits</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">✦</span>
                <div>
                  <strong>Improved Concentration</strong>
                  <p className="opacity-80">Better ability to maintain attention on tasks</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">✦</span>
                <div>
                  <strong>Enhanced Memory</strong>
                  <p className="opacity-80">Better retention and recall of information</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">✦</span>
                <div>
                  <strong>Stress Reduction</strong>
                  <p className="opacity-80">Calmer mind leads to better focus</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-500 mt-1">✦</span>
                <div>
                  <strong>Better Decision Making</strong>
                  <p className="opacity-80">Clearer thinking and problem-solving</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/journal"
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-md inline-block transition-colors"
        >
          Track Your Progress
        </Link>
      </div>
    </main>
  );
}
