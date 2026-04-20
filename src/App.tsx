import { useMemo, useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { Layout } from "./components/Layout";
import { PatientForm } from "./components/PatientForm";
import { PrintReport } from "./components/PrintReport";
import { ResultsView } from "./components/ResultsView";
import { TestEngine } from "./components/TestEngine";
import { ALL_TESTS } from "./constants/tests";
import { PatientProvider, usePatient } from "./context/PatientContext";
import type { TestConfig, TestResult } from "./types/clinical";
import { calculateClinicalResult } from "./utils/clinicalUtils";

type TestAnswers = Record<string, number> | Record<string, Record<string, number>>;

function buildSessionResult(test: TestConfig, answers: TestAnswers): TestResult {
  const calculation = calculateClinicalResult(test, answers);
  return {
    testId: test.id,
    testTitle: test.title,
    score: calculation.score,
    interpretation: calculation.risk.label,
    recommendation: calculation.risk.recommendation,
    riskLevel: calculation.risk.label,
    answers,
    date: new Date().toISOString(),
  };
}

function AppContent() {
  const { patient } = usePatient();
  const [activeTestId, setActiveTestId] = useState<string | null>(null);
  const [visibleResultsTestId, setVisibleResultsTestId] = useState<string | null>(null);
  const [answersByTest, setAnswersByTest] = useState<Record<string, TestAnswers>>({});

  const activeTest = useMemo(
    () => ALL_TESTS.find((test) => test.id === activeTestId) ?? null,
    [activeTestId],
  );

  const sessionResults = useMemo<Record<string, TestResult>>(
    () =>
      Object.entries(answersByTest).reduce<Record<string, TestResult>>((accumulator, [testId, answers]) => {
        const test = ALL_TESTS.find((item) => item.id === testId);
        if (!test) return accumulator;
        accumulator[testId] = buildSessionResult(test, answers);
        return accumulator;
      }, {}),
    [answersByTest],
  );

  function handleSelectTest(testId: string): void {
    if (answersByTest[testId]) {
      setVisibleResultsTestId(testId);
      return;
    }

    setActiveTestId(testId);
  }

  function handleCompleteTest(answers: TestAnswers): void {
    if (!activeTest) return;
    setAnswersByTest((previous) => ({
      ...previous,
      [activeTest.id]: answers,
    }));
    setVisibleResultsTestId(activeTest.id);
    setActiveTestId(null);
  }

  function handleResetResult(testId: string): void {
    setAnswersByTest((previous) => {
      const next = { ...previous };
      delete next[testId];
      return next;
    });
    setVisibleResultsTestId(null);
    setActiveTestId(testId);
  }

  if (!patient) {
    return (
      <Layout>
        <PatientForm />
      </Layout>
    );
  }

  if (activeTest) {
    return (
      <Layout>
        <TestEngine test={activeTest} onComplete={handleCompleteTest} onCancel={() => setActiveTestId(null)} />
      </Layout>
    );
  }

  if (visibleResultsTestId) {
    const visibleAnswers = answersByTest[visibleResultsTestId];
    if (!visibleAnswers) {
      setVisibleResultsTestId(null);
      return null;
    }

    return (
      <Layout>
        <ResultsView
          testId={visibleResultsTestId}
          answers={visibleAnswers}
          onBack={() => setVisibleResultsTestId(null)}
          onReset={() => handleResetResult(visibleResultsTestId)}
        />
        <PrintReport patient={patient} results={sessionResults} />
      </Layout>
    );
  }

  return (
    <Layout>
      <Dashboard onSelectTest={handleSelectTest} completedTests={answersByTest} />
      {Object.keys(sessionResults).length > 0 ? (
        <div className="mt-8 rounded-3xl bg-[#2563eb] p-6 text-white shadow-xl print:hidden">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-black">Informe Consolidado</h2>
              <p className="text-blue-100">
                Exporte con el diálogo nativo del navegador para preservar formato clínico.
              </p>
            </div>
            <button
              onClick={() => window.print()}
              className="rounded-2xl bg-white px-8 py-4 text-base font-black text-[#2563eb] transition hover:opacity-90 active:scale-95"
            >
              Imprimir Informe
            </button>
          </div>
        </div>
      ) : null}
      <PrintReport patient={patient} results={sessionResults} />
    </Layout>
  );
}

export default function App() {
  return (
    <PatientProvider>
      <AppContent />
    </PatientProvider>
  );
}
