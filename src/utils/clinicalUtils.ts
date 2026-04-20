import { ASSIST_SUBSTANCES } from "../constants/tests";
import type { RiskCriteria, RiskLevel, TestConfig } from "../types/clinical";

export type AssistAnswers = Record<string, Record<string, number>>;
export type LinearAnswers = Record<string, number>;

export interface ClinicalResult {
  score: number | Record<string, number>;
  maxAssistScore: number;
  risk: RiskCriteria;
}

const ASSIST_SCORE_QUESTIONS = ["q2", "q3", "q4", "q5", "q6", "q7"] as const;

const DEFAULT_RISK: RiskCriteria = {
  min: 0,
  max: 0,
  label: "Bajo",
  color: "#10b981",
  recommendation: "Sin hallazgos clínicos relevantes.",
};

function safeNumber(value: unknown): number {
  if (typeof value !== "number") return 0;
  return Number.isFinite(value) ? value : 0;
}

function isAssistAnswers(answers: unknown): answers is AssistAnswers {
  return typeof answers === "object" && answers !== null;
}

export function calculateAssistResults(answers: AssistAnswers | null | undefined): Record<string, number> {
  const safeAnswers: AssistAnswers = isAssistAnswers(answers) ? answers : {};

  return ASSIST_SUBSTANCES.reduce<Record<string, number>>((scores, substance) => {
    const substanceAnswers = safeAnswers[substance.id] ?? {};
    const hasLifetimeUse = safeNumber(substanceAnswers.q1) > 0;

    if (!hasLifetimeUse) {
      scores[substance.id] = 0;
      return scores;
    }

    const total = ASSIST_SCORE_QUESTIONS.reduce((accumulator, questionId) => {
      if (substance.id === "a" && questionId === "q5") return accumulator;
      return accumulator + safeNumber(substanceAnswers[questionId]);
    }, 0);

    scores[substance.id] = total;
    return scores;
  }, {});
}

export function calculateTotalScore(answers: LinearAnswers | null | undefined): number {
  const safeAnswers = answers ?? {};
  return Object.values(safeAnswers).reduce((accumulator, value) => accumulator + safeNumber(value), 0);
}

export function getRiskStatus(score: number, criteria: RiskCriteria[] | null | undefined): RiskCriteria {
  const safeCriteria = criteria ?? [];
  const parsedScore = safeNumber(score);
  const match = safeCriteria.find((rule) => parsedScore >= rule.min && parsedScore <= rule.max);
  return match ?? DEFAULT_RISK;
}

export function getAssistRiskLevel(score: number, subId: string): RiskLevel {
  const parsedScore = safeNumber(score);
  if (subId === "b") {
    if (parsedScore <= 10) return "Bajo";
    if (parsedScore <= 26) return "Moderado";
    return "Alto";
  }

  if (parsedScore <= 3) return "Bajo";
  if (parsedScore <= 26) return "Moderado";
  return "Alto";
}

export function calculateClinicalResult(
  test: TestConfig,
  answers: AssistAnswers | LinearAnswers | null | undefined,
): ClinicalResult {
  if (test.id === "assist") {
    const assistScores = calculateAssistResults(answers as AssistAnswers | null | undefined);
    const maxAssistScore = Object.values(assistScores).reduce(
      (accumulator, substanceScore) => Math.max(accumulator, safeNumber(substanceScore)),
      0,
    );
    const risk = getRiskStatus(maxAssistScore, test.scoring);
    return {
      score: assistScores,
      maxAssistScore,
      risk,
    };
  }

  const score = calculateTotalScore(answers as LinearAnswers | null | undefined);
  const risk = getRiskStatus(score, test.scoring);
  return {
    score,
    maxAssistScore: 0,
    risk,
  };
}
