
import { useState, useCallback } from 'react';

interface UseTestLogicProps<T> {
  totalSteps: number;
  onComplete: (answers: Record<string, T>) => void;
}

export function useTestLogic<T>({ totalSteps, onComplete }: UseTestLogicProps<T>) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, T>>({});

  const handleAnswer = useCallback((id: string, value: T, nextStep?: number) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
    
    if (nextStep !== undefined) {
      setCurrentStep(nextStep);
    } else if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, totalSteps]);

  const goToPreviousStep = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const progress = (currentStep / totalSteps) * 100;
  const isLastStep = currentStep === totalSteps - 1;

  return {
    currentStep,
    setCurrentStep,
    answers,
    handleAnswer,
    goToPreviousStep,
    progress,
    isLastStep,
    complete: () => onComplete(answers)
  };
}
