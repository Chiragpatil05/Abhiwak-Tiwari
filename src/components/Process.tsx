import { Search, Map, PenTool, PlayCircle, BarChart3 } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function Process() {
  const { ref, isInView } = useInView();

  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'Understanding the Brand',
      description: 'Tone, audience, goals',
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/30'
    },
    {
      number: '02',
      icon: Map,
      title: 'Content Mapping',
      description: 'Educational, entertaining, storytelling, brand-focused',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30'
    },
    {
      number: '03',
      icon: PenTool,
      title: 'Scripting',
      description: 'Hook + Flow + Call to Action',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30'
    },
    {
      number: '04',
      icon: PlayCircle,
      title: 'Execution',
      description: 'Shooting, Editing, Packaging',
      color: 'text-pink-400',
      bgColor: 'bg-pink-500/10',
      borderColor: 'border-pink-500/30'
    },
    {
      number: '05',
      icon: BarChart3,
      title: 'Distribution & Analysis',
      description: 'Post, track numbers, optimize',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/30'
    }
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            My Process of Work
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            No content is just "random." It's intentional and measurable.
          </p>
        </div>

        <div className="space-y-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 delay-${index * 150} ${isInView ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}
            >
              <div className={`relative p-6 ${step.bgColor} border ${step.borderColor} rounded-xl backdrop-blur-sm hover:scale-102 transition-all duration-300 group`}>
                <div className="flex items-center gap-6">
                  <div className={`flex-shrink-0 w-16 h-16 ${step.bgColor} border ${step.borderColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <step.icon className={`w-8 h-8 ${step.color}`} />
                  </div>

                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-sm font-bold ${step.color} opacity-60`}>{step.number}</span>
                      <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                    </div>
                    <p className="text-slate-300">{step.description}</p>
                  </div>

                  <div className={`hidden md:block w-2 h-2 ${step.color.replace('text-', 'bg-')} rounded-full group-hover:scale-150 transition-transform`}></div>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div className="flex justify-center py-3">
                  <div className="w-0.5 h-8 bg-gradient-to-b from-white/20 to-transparent"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
