import { Video, TrendingUp, Award, Gamepad2, GraduationCap, Building2, ShoppingBag } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function BentoGrid() {
  const { ref, isInView } = useInView();

  const achievements = [
    {
      icon: Video,
      number: '500+',
      label: 'Videos Created',
      detail: 'Across YouTube, Instagram & brand collaborations',
      color: 'from-red-500 to-orange-500',
      span: 'md:col-span-2'
    },
    {
      icon: TrendingUp,
      number: '1L+',
      label: 'Views in 3 Days',
      detail: 'Grew a 7K Instagram page to viral success',
      color: 'from-cyan-500 to-blue-500',
      span: 'md:col-span-1'
    },
    {
      icon: Award,
      number: '1L+',
      label: 'YouTube Subscribers',
      detail: 'Earned Silver Play Button',
      color: 'from-yellow-500 to-amber-500',
      span: 'md:col-span-1'
    },
    {
      icon: Gamepad2,
      number: 'Top Brands',
      label: 'Brand Collaborations',
      detail: 'Pokémon, WinZO & more',
      color: 'from-purple-500 to-pink-500',
      span: 'md:col-span-1'
    },
    {
      icon: GraduationCap,
      number: 'Certified',
      label: 'Digital Marketing',
      detail: 'Combining creativity with strategy',
      color: 'from-blue-500 to-indigo-500',
      span: 'md:col-span-1'
    },
    {
      icon: Building2,
      number: 'Institute',
      label: 'Social Media Lead',
      detail: 'Faculty & student content campaigns',
      color: 'from-emerald-500 to-teal-500',
      span: 'md:col-span-2'
    },
    {
      icon: ShoppingBag,
      number: '100+',
      label: 'T-Shirts Sold',
      detail: 'Built and sold own brand in first week',
      color: 'from-orange-500 to-red-500',
      span: 'md:col-span-2'
    }
  ];

  return (
    <section ref={ref} className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Achievements That Matter
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Every milestone gave me not just numbers but also proof of what works in the real content world.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-4 auto-rows-[200px]">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`${achievement.span} transition-all duration-1000 delay-${index * 100} ${
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              <div className="group relative h-full p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-300 hover:scale-[1.02]">
                <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                <div className="relative h-full flex flex-col justify-between">
                  <div>
                    <div className={`inline-flex p-3 bg-gradient-to-br ${achievement.color} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <achievement.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-4xl font-bold text-white mb-2">{achievement.number}</div>
                    <div className="text-lg font-semibold text-slate-200 mb-2">{achievement.label}</div>
                  </div>
                  <p className="text-sm text-slate-400">{achievement.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
