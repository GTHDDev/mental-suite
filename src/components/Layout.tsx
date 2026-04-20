
import { ShieldPlus } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Navbar - Hidden on Print */}
      <nav className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100 dark:border-slate-800 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="bg-indigo-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
                <ShieldPlus className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">Mental<span className="text-indigo-600">Suite</span></span>
            </div>
            <div className="flex items-center gap-4">
               <span className="hidden md:block text-[10px] font-black text-slate-400 uppercase tracking-widest border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-full">
                Grado Clínico v3.0
               </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-10">
        <div className="animate-in fade-in slide-up duration-1000">
          {children}
        </div>
      </main>

      {/* Simple Footer - Hidden on Print */}
      <footer className="mt-auto py-8 text-center text-slate-400 dark:text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em] print:hidden">
        Mental Suite &copy; {new Date().getFullYear()} &bull; Estándar de Excelencia Clínica
      </footer>
    </div>
  );
};
