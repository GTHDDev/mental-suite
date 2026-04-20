
import React from 'react';
import type { Patient, TestResult } from '../types/clinical';
import { getAssistRiskLevel } from '../utils/clinicalUtils';
import { ASSIST_SUBSTANCES } from '../constants/tests';

interface PrintReportProps {
  patient: Patient;
  results: Record<string, TestResult>;
}

export const PrintReport: React.FC<PrintReportProps> = ({ patient, results }) => {
  return (
    <div className="hidden print:block p-16 bg-white text-slate-900 min-h-screen font-sans">
      {/* Membrete */}
      <div className="flex justify-between items-start border-b-8 border-indigo-600 pb-8 mb-12">
        <div>
          <h1 className="text-5xl font-black tracking-tighter italic text-indigo-700">MENTAL SUITE</h1>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.4em] mt-1 ml-1">Reporte Clínico Consolidado</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-black uppercase tracking-tighter">{new Intl.DateTimeFormat('es-ES', { dateStyle: 'long' }).format(new Date())}</p>
          <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">ID: MS-{Date.now().toString(36).toUpperCase()}</p>
        </div>
      </div>

      {/* Datos Paciente */}
      <div className="grid grid-cols-2 gap-12 mb-16 bg-slate-50 p-8 rounded-4xl border-2 border-slate-100">
        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase text-indigo-400 tracking-widest">Información del Paciente</h3>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Apellidos y Nombres</p>
            <p className="text-2xl font-black capitalize text-slate-900">{patient.lastName}, {patient.firstName}</p>
          </div>
          <div className="flex gap-10">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Edad</p>
              <p className="text-xl font-bold">{patient.age} años</p>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Sexo</p>
              <p className="text-xl font-bold">{patient.sex === 'M' ? 'Masculino' : 'Femenino'}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center items-end text-right border-l-2 border-slate-200 pl-12">
          <h3 className="text-[10px] font-black uppercase text-indigo-400 tracking-widest mb-4">Resumen de Evaluación</h3>
          <p className="text-4xl font-black text-indigo-600">{Object.keys(results).length}</p>
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Pruebas Completadas</p>
        </div>
      </div>

      {/* Resultados Seccionados */}
      <div className="space-y-20">
        {Object.values(results).map((res) => (
          <div key={res.testId} className="avoid-break group">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-3xl font-black tracking-tighter uppercase text-slate-900">{res.testTitle}</h2>
              <div className="h-1 flex-1 bg-slate-100"></div>
            </div>

            {res.testId === 'assist' ? (
              <table className="w-full text-left border-collapse rounded-2xl overflow-hidden border-2 border-slate-100">
                <thead className="bg-slate-50 text-[10px] uppercase font-black text-slate-500">
                  <tr>
                    <th className="p-4 border-b border-slate-200">Sustancia Evaluada</th>
                    <th className="p-4 border-b border-slate-200 text-center">Puntaje</th>
                    <th className="p-4 border-b border-slate-200">Interpretación de Riesgo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ASSIST_SUBSTANCES.map(sub => {
                    const assistScores = res.score as Record<string, number>;
                    const assistAnswers = res.answers as Record<string, Record<string, number>>;
                    const score = assistScores[sub.id] || 0;
                    if (score === 0 && !assistAnswers[sub.id]?.['q1']) return null;
                    const risk = getAssistRiskLevel(score, sub.id);
                    return (
                      <tr key={sub.id} className="text-sm">
                        <td className="p-4 font-bold text-slate-700">{sub.name}</td>
                        <td className="p-4 text-center font-black text-xl">{score}</td>
                        <td className="p-4">
                          <span className={`font-black uppercase text-xs px-3 py-1 rounded-full border-2 ${risk === 'Bajo' ? 'text-emerald-600 border-emerald-100 bg-emerald-50' :
                            risk === 'Moderado' ? 'text-amber-600 border-amber-100 bg-amber-50' :
                              'text-red-600 border-red-100 bg-red-50'
                            }`}>Riesgo {risk}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div className="flex gap-8 items-stretch">
                <div className="bg-slate-900 text-white p-8 rounded-3xl flex flex-col items-center justify-center text-center min-w-[160px]">
                  <span className="text-[10px] font-black uppercase text-slate-400 mb-2">Total</span>
                  <p className="text-6xl font-black">{res.score as number}</p>
                </div>
                <div className="flex-1 bg-slate-50 p-8 rounded-3xl border-2 border-slate-100 flex flex-col justify-center">
                  <div className="mb-2">
                    <span className="text-[10px] font-black uppercase text-indigo-400 tracking-widest">Resultado Clínico</span>
                    <p className="text-2xl font-black uppercase text-slate-900 leading-none">Riesgo {res.riskLevel}</p>
                  </div>
                  <p className="text-slate-600 font-bold leading-relaxed italic border-l-4 border-indigo-200 pl-4">"{res.recommendation}"</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Firmas */}
      <div className="mt-40 grid grid-cols-2 gap-32 text-center">
        <div className="space-y-3">
          <div className="border-t-4 border-slate-900 pt-3">
            <p className="text-sm font-black uppercase tracking-tighter">Firma del Profesional Evaluador</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Validación Clínica Sistema Mental Suite</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="border-t-4 border-slate-900 pt-3">
            <p className="text-sm font-black uppercase tracking-tighter">Sello Institucional / Validación</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Protocolo de Intervención en Adicciones</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 text-center">
        <p className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.5em]">Este reporte es una herramienta de apoyo diagnóstico y no reemplaza el juicio clínico final.</p>
      </div>
    </div>
  );
};
