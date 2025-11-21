import { useEffect, useState } from 'react';
import { Film, Clapperboard } from 'lucide-react';

export default function Preloader({ isLoading }: { isLoading: boolean }) {
  const [progress, setProgress] = useState(0);
  const [clapperOpen, setClapperOpen] = useState(true);

  useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + Math.random() * 30;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [isLoading]);

  useEffect(() => {
    const clapperInterval = setInterval(() => {
      setClapperOpen((prev) => !prev);
    }, 600);

    return () => clearInterval(clapperInterval);
  }, []);

  return (
    <div
      className={`fixed inset-0 bg-slate-950 z-[9999] flex items-center justify-center transition-all duration-700 ${
        isLoading ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-blue-500/5 to-purple-500/5"></div>
      <div className="absolute inset-0 bg-grid-slate opacity-10"></div>

      <div className="relative z-10 flex flex-col items-center justify-center gap-8">
        <div className="relative w-32 h-32">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>

          <div className="relative w-full h-full flex items-center justify-center">
            <div className="absolute inset-0 border-4 border-transparent border-t-cyan-400 border-r-blue-400 rounded-full animate-spin"></div>

            <div className="relative flex items-center justify-center gap-6">
              <div className={`transition-all duration-500 transform ${clapperOpen ? 'rotate-0 scale-100' : '-rotate-45 scale-95'}`}>
                <Film className="w-16 h-16 text-cyan-400" />
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-400 blur-xl opacity-30 animate-pulse"></div>
                <Clapperboard className="relative w-16 h-16 text-yellow-400 animate-bounce" />
              </div>

              <div className={`transition-all duration-500 transform ${clapperOpen ? 'rotate-0 scale-100' : 'rotate-45 scale-95'}`}>
                <Film className="w-16 h-16 text-blue-400" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-2">Creating Magic</h3>
            <p className="text-slate-400 text-sm">Preparing your experience...</p>
          </div>

          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden backdrop-blur-xl border border-white/20">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${Math.min(progress, 100)}%` }}
            ></div>
          </div>

          <p className="text-cyan-400 text-xs font-semibold">{Math.min(Math.round(progress), 100)}%</p>
        </div>

        <div className="mt-8">
          <div className="grid grid-cols-3 gap-3">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse animation-delay-200"></div>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse animation-delay-400"></div>
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="text-xs text-slate-500 tracking-widest">ABHIWAK TIWARI</p>
        </div>
      </div>

      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-96 h-96 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${8 + i}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
