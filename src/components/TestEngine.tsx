import React, { useState } from 'react';
import type { TestConfig } from '../types/clinical';
import { ASSIST_SUBSTANCES, ASSIST_QUESTIONS } from '../constants/tests';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TestEngineProps {
  test: TestConfig;
  onComplete: (answers: Record<string, number> | Record<string, Record<string, number>>) => void;
  onCancel: () => void;
}

export const TestEngine: React.FC<TestEngineProps> = ({ test, onComplete, onCancel }) => {
  const isAssist = test.id === 'assist';
  const [step, setStep] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [assistAnswers, setAssistAnswers] = useState<Record<string, Record<string, number>>>({});
  const [linearAnswers, setLinearAnswers] = useState<Record<string, number>>({});

  const questions = isAssist ? ASSIST_QUESTIONS : test.questions;
  const currentQuestion = questions[step];
  const currentSubstance = isAssist ? ASSIST_SUBSTANCES[subIndex] : null;

  const handleAnswer = (val: number) => {
    if (isAssist) {
      const subId = currentSubstance!.id;
      const qId = currentQuestion.id;
      const previousSubstanceAnswers = assistAnswers[subId] ?? {};
      const newAnswers: Record<string, Record<string, number>> = {
        ...assistAnswers,
        [subId]: { ...previousSubstanceAnswers, [qId]: val },
      };
      setAssistAnswers(newAnswers);

      // Skip logic: If Q2 is "Never" (0), skip Q3, Q4, Q5 for that substance
      if (qId === 'q2' && val === 0) {
        setStep(5); // Go to Q6
        return;
      }

      if (step < questions.length - 1) {
        setStep(step + 1);
      } else if (subIndex < ASSIST_SUBSTANCES.length - 1) {
        setSubIndex(subIndex + 1);
        setStep(0);
      } else {
        onComplete(newAnswers);
      }
    } else {
      const newLinearAnswers: Record<string, number> = { ...linearAnswers, [currentQuestion.id]: val };
      setLinearAnswers(newLinearAnswers);
      if (step < questions.length - 1) {
        setStep(step + 1);
      } else {
        onComplete(newLinearAnswers);
      }
    }
  };

  const progress = isAssist 
    ? ((subIndex * questions.length + step) / (ASSIST_SUBSTANCES.length * questions.length)) * 100
    : (step / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-2xl border border-slate-100">
      <div className="flex justify-between items-center mb-8">
        <button onClick={onCancel} className="text-slate-400 hover:text-red-500 font-bold uppercase text-xs flex items-center gap-1 transition-colors">
          <ChevronLeft size={16} /> Cancelar
        </button>
        <div className="flex-1 mx-8 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
        <span className="text-xs font-black text-indigo-600 uppercase">{test.title}</span>
      </div>

      <div className="mb-10">
        {isAssist && (
          <span className="inline-block bg-indigo-50 text-indigo-700 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-4">
            Sustancia: {currentSubstance?.name}
          </span>
        )}
        <h2 className="text-2xl font-black text-slate-900 leading-tight text-balance">
          {currentQuestion.text}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {currentQuestion.options.map(opt => (
          <button
            key={opt.label}
            onClick={() => handleAnswer(opt.value)}
            className="text-left p-5 rounded-2xl border-2 border-slate-100 hover:border-indigo-500 hover:bg-indigo-50 transition-all active:scale-[0.99] group flex justify-between items-center"
          >
            <span className="font-bold text-slate-700 group-hover:text-indigo-900">{opt.label}</span>
            <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-400 transition-transform group-hover:translate-x-1" />
          </button>
        ))}
      </div>
    </div>
  );
};
