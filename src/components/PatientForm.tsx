
import React, { useState } from 'react';
import { usePatient } from '../context/PatientContext';
import { User, Calendar, Users, ArrowRight, ShieldCheck } from 'lucide-react';
import type { Patient } from '../types/clinical';

export const PatientForm: React.FC = () => {
  const { setPatient } = usePatient();
  const [formData, setFormData] = useState<Patient>({
    firstName: '',
    lastName: '',
    age: 18,
    sex: 'M',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.firstName && formData.lastName && formData.age) {
      setPatient(formData);
    }
  };

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-4 bg-indigo-600 rounded-3xl text-white shadow-2xl shadow-indigo-200 dark:shadow-none mb-6">
          <ShieldCheck size={40} />
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight mb-3">Registro Clínico</h1>
        <p className="text-gray-500 dark:text-gray-400 font-medium max-w-md mx-auto">Complete la información del paciente para iniciar la batería de pruebas diagnósticas.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-6 md:p-10 rounded-3xl shadow-2xl border border-gray-100 dark:border-slate-800 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 ml-1">
              <User size={14} /> Nombres
            </label>
            <input
              required
              type="text"
              placeholder="Ej. Juan Andrés"
              className="w-full p-4 rounded-2xl border-2 border-gray-50 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 transition-all outline-none font-bold text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-slate-600"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 ml-1">
              <User size={14} /> Apellidos
            </label>
            <input
              required
              type="text"
              placeholder="Ej. Pérez García"
              className="w-full p-4 rounded-2xl border-2 border-gray-50 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 transition-all outline-none font-bold text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-slate-600"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 ml-1">
              <Calendar size={14} /> Edad
            </label>
            <input
              required
              type="number"
              min="1"
              max="120"
              className="w-full p-4 rounded-2xl border-2 border-gray-50 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50 focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 transition-all outline-none font-bold text-gray-900 dark:text-white h-[60px]"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 ml-1">
              <Users size={14} /> Sexo
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(['M', 'F'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFormData({ ...formData, sex: s })}
                  className={`p-4 rounded-2xl border-2 font-bold transition-all h-[60px] active:scale-95 ${
                    formData.sex === s
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100 dark:shadow-none'
                      : 'border-gray-50 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50 text-gray-400 hover:border-indigo-200'
                  }`}
                >
                  {s === 'M' ? 'Masculino' : 'Femenino'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-slate-900 dark:bg-indigo-600 hover:bg-black dark:hover:bg-indigo-700 text-white p-5 rounded-2xl font-black text-lg transition-all shadow-xl active:scale-[0.98] flex items-center justify-center gap-3 mt-4"
        >
          Comenzar Evaluación <ArrowRight size={22} />
        </button>
      </form>
      
      <p className="text-center mt-8 text-xs font-bold text-gray-400 uppercase tracking-widest opacity-50">
        Cumplimiento normativo de protección de datos médicos
      </p>
    </div>
  );
};
