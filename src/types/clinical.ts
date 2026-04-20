export type RiskLevel = 'Bajo' | 'Moderado' | 'Alto' | 'Crítico';

export interface Patient {
  firstName: string;
  lastName: string;
  age: number;
  sex: 'M' | 'F' | 'Otro';
}

export interface TestOption {
  label: string;
  value: number;
}

export interface TestQuestion {
  id: string;
  text: string;
  options: TestOption[];
  redFlag?: boolean;
}

export interface RiskCriteria {
  min: number;
  max: number;
  label: RiskLevel;
  color: string;
  recommendation: string;
}

export interface TestConfig {
  id: string;
  title: string;
  description: string;
  questions: TestQuestion[];
  scoring: RiskCriteria[];
}

export interface TestResult {
  testId: string;
  testTitle: string;
  score: number | Record<string, number>;
  interpretation: string;
  recommendation: string;
  riskLevel: RiskLevel;
  answers: Record<string, number> | Record<string, Record<string, number>>;
  date: string;
}
