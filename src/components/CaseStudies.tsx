import { Instagram, Building2, ArrowUpRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function CaseStudies() {
  const { ref, isInView } = useInView();

  const cases = [
    {
      icon: Instagram,
      title: 'Instagram Growth Case',
      challenge: 'Client\'s page had only ~7K followers with stagnant views',
      results: [
        'Reels got 1 Lakh+ views in 3 days',
        'Engagement shot up dramatically',
        'New followers increased consistently'
      ],
      solution: 'Applied real content strategy, not random posting',
      color: 'text-pink-400',
      bgGradient: 'from-pink-500/10 via-purple-500/10 to-blue-500/10',
      accentColor: 'bg-pink-500'
    },
    {
      icon: Building2,
      title: 'Institute Social Media',
      challenge: 'Faculty + students = very different tones to balance',
      results: [
        'Created balanced content flow for both audiences',
        'Made it professional and relatable',
        'Brand became visible, engaging, and respected'
      ],
      solution: 'Strategic content mapping that unified diverse voices',
      color: 'text-blue-400',
      bgGradient: 'from-blue-500/10 via-cyan-500/10 to-teal-500/10',
      accentColor: 'bg-blue-500'
    }
  ];

  return (
    <section ref={ref} className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-pink-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Success Stories
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Real results from real projects. Numbers that tell a story.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {cases.map((caseStudy, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 delay-${index * 300} ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            >
              <div className={`p-8 bg-gradient-to-br ${caseStudy.bgGradient} border border-white/10 rounded-2xl backdrop-blur-sm hover:scale-105 transition-all duration-300 h-full group`}>
                <div className="flex items-center justify-between mb-6">
                  <caseStudy.icon className={`w-12 h-12 ${caseStudy.color}`} />
                  <ArrowUpRight className={`w-6 h-6 ${caseStudy.color} group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform`} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">{caseStudy.title}</h3>

                <div className="mb-6">
                  <div className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">Challenge</div>
                  <p className="text-slate-300">{caseStudy.challenge}</p>
                </div>

                <div className="mb-6">
                  <div className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-3">Results</div>
                  <ul className="space-y-2">
                    {caseStudy.results.map((result, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <div className={`w-1.5 h-1.5 ${caseStudy.accentColor} rounded-full mt-2 flex-shrink-0`}></div>
                        <span className="text-slate-300">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`p-4 bg-white/5 border border-white/10 rounded-lg`}>
                  <div className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">How?</div>
                  <p className={`${caseStudy.color} font-medium`}>{caseStudy.solution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
