import React, { useMemo } from 'react';
import { usePatient } from '../context/PatientContext';
import { ALL_TESTS, ASSIST_SUBSTANCES, ASSIST_TEST } from '../constants/tests';
import { calculateAssistResults, calculateTotalScore, getRiskStatus, getAssistRiskLevel } from '../utils/clinicalUtils';
import { Printer, RefreshCw, ShieldCheck, AlertCircle, ChevronLeft } from 'lucide-react';
import type { TestResult } from '../types/clinical';

interface ResultsViewProps {
  testId: string;
  answers: Record<string, number> | Record<string, Record<string, number>>;
  onBack: () => void;
  onReset: () => void;
}

function isAssistAnswers(
  value: Record<string, number> | Record<string, Record<string, number>>,
): value is Record<string, Record<string, number>> {
  const firstValue = Object.values(value)[0];
  return typeof firstValue === 'object' && firstValue !== null;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ testId, answers, onBack, onReset }) => {
  const { patient } = usePatient();
  
  const test = useMemo(() => {
    if (testId === 'assist') return ASSIST_TEST;
    return ALL_TESTS.find(t => t.id === testId);
  }, [testId]);

  const result: TestResult | null = useMemo(() => {
    if (!test || !patient || !answers) return null;
    const date = new Date().toISOString();
    
    if (testId === 'assist') {
      const assistAnswers = isAssistAnswers(answers) ? answers : {};
      const scores = calculateAssistResults(assistAnswers);
      const maxScore = Math.max(...Object.values(scores), 0);
      const risk = getRiskStatus(maxScore, test.scoring);
      return { testId, testTitle: test.title, score: scores, interpretation: 'Múltiple', recommendation: risk.recommendation, riskLevel: risk.label, answers: assistAnswers, date };
    } else {
      const linearAnswers = isAssistAnswers(answers) ? {} : answers;
      const total = calculateTotalScore(linearAnswers);
      const risk = getRiskStatus(total, test.scoring);
      return { testId, testTitle: test.title, score: total, interpretation: risk.label, recommendation: risk.recommendation, riskLevel: risk.label, answers: linearAnswers, date };
    }
  }, [test, patient, answers, testId]);

  if (!result || !test || !patient) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8 no-print">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-xl border border-slate-100">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-indigo-600" size={28} />
          <div>
            <h1 className="text-xl font-black">Evaluación Finalizada</h1>
            <p className="text-sm text-slate-500 font-medium">Resultados clínicos validados</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => window.print()} className="bg-slate-800 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-900 transition-colors">
            <Printer size={18} /> Imprimir
          </button>
          <button onClick={onReset} className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-colors">
            <RefreshCw size={18} /> Reiniciar
          </button>
        </div>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-slate-100">
        <div className="border-b-4 border-slate-900 pb-8 mb-8">
          <h1 className="text-3xl font-black tracking-tighter uppercase">{test.title}</h1>
          <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{patient.lastName}, {patient.firstName}</p>
        </div>

        {testId === 'assist' ? (
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-500">
                <tr><th className="p-4">Sustancia</th><th className="p-4 text-center">Score</th><th className="p-4">Riesgo</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ASSIST_SUBSTANCES.map(sub => {
                  const score = (result.score as Record<string, number>)[sub.id] || 0;
                  const assistAnswers = answers as Record<string, Record<string, number>>;
                  if (score === 0 && !assistAnswers[sub.id]?.['q1']) return null;
                  const risk = getAssistRiskLevel(score, sub.id);
                  return (
                    <tr key={sub.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-bold">{sub.name}</td>
                      <td className="p-4 text-center font-black text-lg">{score}</td>
                      <td className="p-4 font-black uppercase text-[10px]">Riesgo {risk}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-8 items-center bg-slate-50 p-10 rounded-4xl">
            <div className="text-center">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Puntaje Total</span>
              <p className="text-7xl font-black text-slate-900 leading-none">{result.score as number}</p>
            </div>
            <div className="flex-1 border-t-2 md:border-t-0 md:border-l-2 border-slate-200 pt-8 md:pt-0 md:pl-12 space-y-4">
               <div>
                <p className="font-bold text-slate-400 uppercase text-[10px] mb-1">Interpretación</p>
                <p className="text-2xl font-black uppercase text-indigo-600">Riesgo {result.riskLevel}</p>
               </div>
               <p className="text-lg font-bold text-slate-600 leading-relaxed italic">"{result.recommendation}"</p>
            </div>
          </div>
        )}

        {testId === 'bdi2' && ((answers as Record<string, number>)['b9'] || 0) > 0 && (
           <div className="mt-8 p-6 bg-red-600 text-white rounded-2xl flex items-center gap-4 animate-pulse">
              <AlertCircle size={32} />
              <p className="font-black uppercase tracking-tight text-lg">Alerta: Riesgo de ideación suicida detectado.</p>
           </div>
        )}
      </div>
      
      <div className="text-center">
        <button onClick={onBack} className="text-indigo-600 font-bold hover:underline flex items-center gap-2 mx-auto">
          <ChevronLeft size={16} /> Volver al Menú Principal
        </button>
      </div>
    </div>
  );
};
