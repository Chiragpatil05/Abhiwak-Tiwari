import { Mic, Home, Heart } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function Story() {
  const { ref, isInView } = useInView();

  const milestones = [
    {
      icon: Mic,
      title: 'The ₹300 Mic That Started It All',
      description: 'When I started, I didn\'t even have a proper mic. My first "big tool" was a ₹300 mic I bought with birthday contributions from friends. That mic became the symbol of my creator journey.',
      gradient: 'from-cyan-500 to-blue-500',
      delay: 'delay-200'
    },
    {
      icon: Home,
      title: 'Recording in a Garage Studio',
      description: 'I used to record late at night because my home was noisy. I built a small studio in a garage, dealing with dust and disturbance, just to keep going. The struggle made me stronger.',
      gradient: 'from-blue-500 to-purple-500',
      delay: 'delay-400'
    },
    {
      icon: Heart,
      title: 'The Power of Consistency',
      description: 'Even when I got typhoid and took a 3-month break, I came back stronger — because this isn\'t just work for me, it\'s who I am. I create content out of hunger and consistency.',
      gradient: 'from-purple-500 to-pink-500',
      delay: 'delay-600'
    }
  ];

  return (
    <section ref={ref} className="py-32 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-20 transition-all duration-1000 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-block mb-6">
            <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-cyan-400 text-sm font-medium backdrop-blur-xl">
              My Journey
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            The Story Behind The Creator
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            From a ₹300 mic to a Silver Play Button — every struggle shaped my craft
          </p>
        </div>

        <div className="space-y-8">
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            return (
              <div
                key={index}
                className={`group transition-all duration-1000 ${milestone.delay} ${isInView ? 'translate-x-0 opacity-100' : (index % 2 === 0 ? '-translate-x-10' : 'translate-x-10') + ' opacity-0'}`}
              >
                <div className="relative p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl hover:border-white/20 transition-all duration-300 hover:scale-105">
                  <div className={`absolute inset-0 bg-gradient-to-br ${milestone.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300`}></div>

                  <div className="relative flex gap-6 items-start">
                    <div className={`flex-shrink-0 p-4 bg-gradient-to-br ${milestone.gradient} rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-3">{milestone.title}</h3>
                      <p className="text-slate-400 leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className={`mt-16 relative transition-all duration-1000 delay-800 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 blur-3xl opacity-20"></div>
          <div className="relative p-10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl text-center">
            <p className="text-2xl sm:text-3xl text-white font-bold leading-relaxed">
              I don't create content out of luxury —
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400"> I create it out of hunger and consistency.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
