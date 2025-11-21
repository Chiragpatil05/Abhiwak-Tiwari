import { Heart, Repeat, TrendingUp } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function Philosophy() {
  const { ref, isInView } = useInView();

  const principles = [
    {
      icon: Heart,
      title: 'Relatable',
      description: 'Rooted in daily life & emotions',
      gradient: 'from-rose-500 to-pink-500',
      glowColor: 'rose'
    },
    {
      icon: Repeat,
      title: 'Repeatable',
      description: 'Something people share & quote',
      gradient: 'from-cyan-500 to-blue-500',
      glowColor: 'cyan'
    },
    {
      icon: TrendingUp,
      title: 'Scalable',
      description: 'A system for long-term growth',
      gradient: 'from-emerald-500 to-teal-500',
      glowColor: 'emerald'
    }
  ];

  return (
    <section ref={ref} className="py-32 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-20 transition-all duration-1000 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-cyan-400 text-sm font-medium backdrop-blur-xl">
              My Approach
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Philosophy of Content
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            I don't believe in "posting for the sake of posting." I believe in content with purpose —
            content that sticks in people's minds and makes them think of you even after they scroll away.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {principles.map((principle, index) => (
            <div
              key={index}
              className={`group transition-all duration-1000 delay-${index * 200} ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            >
              <div className="relative h-full p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl hover:border-white/20 transition-all duration-300 hover:scale-105">
                <div className={`absolute inset-0 bg-gradient-to-br ${principle.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300`}></div>

                <div className="relative">
                  <div className={`inline-flex p-4 bg-gradient-to-br ${principle.gradient} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <principle.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{principle.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{principle.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center transition-all duration-1000 delay-600 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 blur-3xl opacity-20"></div>
            <div className="relative p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl">
              <blockquote className="text-2xl sm:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 italic">
                "For me, virality is a by-product. The main product is connection."
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
