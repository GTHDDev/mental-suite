
import React from 'react';
import { ALL_TESTS } from '../constants/tests';
import { usePatient } from '../context/PatientContext';
import { ClipboardList, ArrowRight, User, LogOut, Activity, Star } from 'lucide-react';

interface DashboardProps {
  onSelectTest: (testId: string) => void;
  completedTests: Record<string, any>;
}

export const Dashboard: React.FC<DashboardProps> = ({ onSelectTest, completedTests }) => {
  const { patient, setPatient } = usePatient();

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Patient Profile Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white dark:bg-slate-900 p-8 rounded-4xl shadow-2xl shadow-indigo-100 dark:shadow-none border border-gray-100 dark:border-slate-800">
        <div className="flex items-center gap-6">
          <div className="h-20 w-20 bg-linear-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-indigo-200 dark:shadow-none">
            <User size={40} />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                {patient?.firstName} {patient?.lastName}
              </h1>
              <span className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Paciente</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 font-bold flex items-center gap-4">
              <span>{patient?.age} años</span>
              <span className="h-1 w-1 bg-gray-300 rounded-full"></span>
              <span>Sexo: {patient?.sex === 'M' ? 'Masculino' : 'Femenino'}</span>
            </p>
          </div>
        </div>
        <button 
          onClick={() => setPatient(null)}
          className="flex items-center gap-2 text-red-500 hover:text-red-600 font-black uppercase tracking-tighter text-xs p-4 rounded-2xl hover:bg-red-50 dark:hover:bg-red-950/20 transition-all active:scale-95"
        >
          <LogOut size={18} /> Finalizar Sesión
        </button>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-100 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Pruebas Totales</p>
          <p className="text-3xl font-black text-slate-900 dark:text-white">{ALL_TESTS.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-100 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Completadas</p>
          <p className="text-3xl font-black text-emerald-500">{Object.keys(completedTests).length}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-100 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Pendientes</p>
          <p className="text-3xl font-black text-indigo-500">{ALL_TESTS.length - Object.keys(completedTests).length}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-100 dark:border-slate-800">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Estado</p>
          <p className="text-sm font-black text-amber-500 uppercase flex items-center gap-1 mt-2">
            <Activity size={14} /> En Proceso
          </p>
        </div>
      </div>

      {/* Tests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {ALL_TESTS.map((test) => {
          const isCompleted = completedTests[test.id] !== undefined;
          return (
            <div 
              key={test.id}
              className={`group relative bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] shadow-xl transition-all duration-500 border-2 active:scale-[0.98] ${
                isCompleted 
                ? 'border-emerald-500 shadow-emerald-100 dark:shadow-none' 
                : 'border-transparent hover:border-indigo-400 shadow-indigo-100/50 dark:shadow-none'
              }`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`p-4 rounded-2xl transition-transform group-hover:scale-110 duration-500 ${
                  isCompleted 
                  ? 'bg-emerald-500 text-white' 
                  : 'bg-indigo-600 text-white'
                }`}>
                  <ClipboardList size={28} />
                </div>
                {isCompleted && (
                  <div className="flex items-center gap-1 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest animate-in fade-in zoom-in">
                    <Star size={12} fill="currentColor" /> Completado
                  </div>
                )}
              </div>
              
              <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3 tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {test.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 font-medium text-sm mb-8 leading-relaxed line-clamp-3">
                {test.description}
              </p>
              
              <button
                onClick={() => onSelectTest(test.id)}
                className={`w-full flex items-center justify-center gap-3 py-5 rounded-2xl font-black transition-all ${
                  isCompleted 
                    ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100' 
                    : 'bg-slate-900 dark:bg-indigo-600 text-white hover:bg-black dark:hover:bg-indigo-700'
                }`}
              >
                {isCompleted ? 'Revisar Resultados' : 'Iniciar Evaluación'}
                <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
