import { PenTool, Target, Zap, Edit } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function Strengths() {
  const { ref, isInView } = useInView();

  const strengths = [
    {
      icon: PenTool,
      title: 'Scripting & Storytelling',
      points: [
        'I don\'t write scripts like "lines to speak"',
        'I write mini-stories that hook, entertain, and make people stay till the end',
        'Most scripts come from daily observations, slang, and trends — making them authentic'
      ],
      color: 'text-purple-400',
      bgGradient: 'from-purple-500/10 to-pink-500/10',
      borderColor: 'border-purple-500/30'
    },
    {
      icon: Target,
      title: 'Content Strategy',
      points: [
        'I know what works for Instagram, YouTube, and LinkedIn',
        'Each platform needs a different flavor',
        'I create content systems, not just random posts'
      ],
      color: 'text-cyan-400',
      bgGradient: 'from-cyan-500/10 to-blue-500/10',
      borderColor: 'border-cyan-500/30'
    },
    {
      icon: Zap,
      title: 'Execution Under Pressure',
      points: [
        'Created a full video within 48 hours (idea arrived 12 hours before deadline)',
        'Scripted in 2-3 hrs, shot & edited in 3-4 hrs, and delivered',
        'Result: A high-performing video proving pressure doesn\'t kill creativity'
      ],
      color: 'text-yellow-400',
      bgGradient: 'from-yellow-500/10 to-orange-500/10',
      borderColor: 'border-yellow-500/30'
    },
    {
      icon: Edit,
      title: 'Editing & Teamwork',
      points: [
        'My editor Ashwin and I have perfect sync',
        'We don\'t just edit videos, we edit for brand recall',
        'One editor with clarity > ten editors with confusion'
      ],
      color: 'text-emerald-400',
      bgGradient: 'from-emerald-500/10 to-teal-500/10',
      borderColor: 'border-emerald-500/30'
    }
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            My Superpowers
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Skills honed through 8+ years of real-world content creation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {strengths.map((strength, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 delay-${index * 200} ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            >
              <div className={`p-8 bg-gradient-to-br ${strength.bgGradient} border ${strength.borderColor} rounded-2xl backdrop-blur-sm hover:scale-105 transition-all duration-300 h-full`}>
                <strength.icon className={`w-12 h-12 ${strength.color} mb-6`} />
                <h3 className="text-2xl font-bold text-white mb-6">{strength.title}</h3>
                <ul className="space-y-4">
                  {strength.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className={`w-2 h-2 ${strength.color.replace('text-', 'bg-')} rounded-full mt-2 flex-shrink-0`}></div>
                      <span className="text-slate-300 leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
