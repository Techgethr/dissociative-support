'use client';

import React, { useState, useEffect } from 'react';
import { Authenticated } from 'convex/react';
import Sidebar from '../../components/Sidebar';

export default function BreathingPage() {
  return (
    <Authenticated>
      <div className="flex h-screen">
        <Sidebar />
        <BreathingContent />
      </div>
    </Authenticated>
  );
}

function BreathingContent() {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setCurrentStep((prev) => (prev + 1) % 4);
      setTimeLeft(4);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const startExercise = () => {
    setIsActive(true);
    setCurrentStep(0);
    setTimeLeft(4);
  };

  const stopExercise = () => {
    setIsActive(false);
    setCurrentStep(0);
    setTimeLeft(0);
  };

  return (
    <main className="flex-1 p-4 md:p-8 flex flex-col gap-8 max-w-none lg:max-w-5xl xl:max-w-6xl mx-auto overflow-y-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">🫁 Breathing Exercises</h1>
        <p className="text-lg opacity-80">
          Guided breathing techniques to reduce stress, anxiety, and promote relaxation
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Choose Your Exercise</h2>
          <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Box Breathing (4-4-4-4)</h3>
            <p className="mb-4 opacity-90">A simple technique used by Navy SEALs for stress reduction.</p>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">1</span>
                <span className="text-sm">Inhale for 4 counts</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">2</span>
                <span className="text-sm">Hold for 4 counts</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">3</span>
                <span className="text-sm">Exhale for 4 counts</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">4</span>
                <span className="text-sm">Hold for 4 counts</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-4">Interactive Guide</h3>

            {!isActive ? (
              <div>
                <div className="mb-6">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                    <span className="text-white text-2xl">🫁</span>
                  </div>
                  <p className="opacity-80 mb-4">Ready to begin your breathing exercise?</p>
                </div>
                <button
                  onClick={startExercise}
                  className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-md transition-colors"
                >
                  Start Exercise
                </button>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <div className={`w-32 h-32 mx-auto mb-4 rounded-full flex items-center justify-center text-2xl transition-all duration-1000 ${
                    currentStep === 0 ? 'bg-blue-400 scale-110' :
                    currentStep === 1 ? 'bg-yellow-400 scale-105' :
                    currentStep === 2 ? 'bg-green-400 scale-110' :
                    'bg-purple-400 scale-105'
                  }`}>
                    <span className="text-white">
                      {currentStep === 0 ? '🫁' :
                       currentStep === 1 ? '⏸️' :
                       currentStep === 2 ? '💨' :
                       '⏸️'}
                    </span>
                  </div>
                  <p className="text-lg font-semibold mb-2">
                    {currentStep === 0 ? 'Breathe In' :
                     currentStep === 1 ? 'Hold' :
                     currentStep === 2 ? 'Breathe Out' :
                     'Hold'}
                  </p>
                  <p className="text-3xl font-bold text-blue-600">{timeLeft}</p>
                </div>
                <button
                  onClick={stopExercise}
                  className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-md transition-colors"
                >
                  Stop Exercise
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
