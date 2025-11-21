import { Heart, Lightbulb, Target, Clock } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function WhyWorkWithMe() {
  const { ref, isInView } = useInView();

  const reasons = [
    {
      icon: Heart,
      text: 'I\'ve been a creator myself — so I know the struggles inside out',
      gradient: 'from-rose-500 to-pink-500'
    },
    {
      icon: Lightbulb,
      text: 'I understand both sides: the emotional side of storytelling + the technical side of strategy',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Target,
      text: 'I don\'t just "deliver videos," I build brand memory',
      gradient: 'from-cyan-500 to-blue-500'
    },
    {
      icon: Clock,
      text: 'I can handle tight deadlines without compromising on quality',
      gradient: 'from-emerald-500 to-teal-500'
    }
  ];

  return (
    <section ref={ref} className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Why Work With Me?
          </h2>
        </div>

        <div className="space-y-6 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 delay-${index * 200} ${isInView ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}
            >
              <div className="group p-6 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br ${reason.gradient} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <reason.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-lg text-slate-200 leading-relaxed">{reason.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center p-8 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 border border-cyan-500/30 rounded-2xl backdrop-blur-sm transition-all duration-1000 delay-800 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <p className="text-2xl text-white font-semibold leading-relaxed">
            If you want a partner who thinks like a creator and works like a strategist,
            <span className="text-cyan-400"> I'm your guy.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
