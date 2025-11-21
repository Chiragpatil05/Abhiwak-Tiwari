import { Video, TrendingUp, Award, Gamepad2, GraduationCap, Building2, ShoppingBag } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function Achievements() {
  const { ref, isInView } = useInView();

  const achievements = [
    {
      icon: Video,
      number: '500+',
      label: 'Videos Created',
      detail: 'Across YouTube, Instagram & brand collaborations',
      color: 'text-red-400',
      bgColor: 'bg-red-500/10'
    },
    {
      icon: TrendingUp,
      number: '1L+',
      label: 'Views in 3 Days',
      detail: 'Grew a 7K Instagram page to viral success',
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10'
    },
    {
      icon: Award,
      number: '1L+',
      label: 'YouTube Subscribers',
      detail: 'Earned Silver Play Button',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/10'
    },
    {
      icon: Gamepad2,
      number: 'Top Brands',
      label: 'Brand Collaborations',
      detail: 'Pokémon, WinZO & more',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10'
    },
    {
      icon: GraduationCap,
      number: 'Certified',
      label: 'Digital Marketing',
      detail: 'Combining creativity with strategy',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10'
    },
    {
      icon: Building2,
      number: 'Institute',
      label: 'Social Media Lead',
      detail: 'Faculty & student content campaigns',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10'
    },
    {
      icon: ShoppingBag,
      number: '100+',
      label: 'T-Shirts Sold',
      detail: 'Built and sold own brand in first week',
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/10'
    }
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Achievements That Matter
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Every milestone gave me not just numbers but also proof of what works in the real content world.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`transition-all duration-1000 delay-${index * 100} ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            >
              <div className={`p-6 ${achievement.bgColor} border border-white/10 rounded-xl backdrop-blur-sm hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-${achievement.color}/20 group`}>
                <achievement.icon className={`w-10 h-10 ${achievement.color} mb-4 group-hover:scale-110 transition-transform`} />
                <div className="text-3xl font-bold text-white mb-2">{achievement.number}</div>
                <div className="text-lg font-semibold text-slate-200 mb-2">{achievement.label}</div>
                <p className="text-sm text-slate-400">{achievement.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
