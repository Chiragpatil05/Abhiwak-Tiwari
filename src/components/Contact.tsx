import { Mail, MessageCircle, Sparkles, Video, Award, Zap } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function Contact() {
  const { ref, isInView } = useInView();

  const stats = [
    { icon: Video, value: '500+', label: 'Videos Created', gradient: 'from-cyan-500 to-blue-500' },
    { icon: Award, value: '8+', label: 'Years Experience', gradient: 'from-blue-500 to-purple-500' },
    { icon: Zap, value: '100%', label: 'Commitment', gradient: 'from-purple-500 to-pink-500' },
  ];

  return (
    <section ref={ref} className="py-32 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="absolute inset-0 bg-grid-slate opacity-20"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center transition-all duration-1000 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 blur-2xl opacity-50 animate-pulse"></div>
              <Sparkles className="relative w-20 h-20 text-cyan-400" />
            </div>
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
            Let's Create Something
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              Unforgettable
            </span>
          </h2>

          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            For me, content is not a job. It's a journey I've been on since my school days.
            If you're looking for someone who can bring clarity, creativity, and results, let's talk.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                Get In Touch
                <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
              </span>
            </button>
            <button className="px-8 py-4 bg-white/5 border border-white/10 backdrop-blur-xl text-white rounded-full font-semibold text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Schedule a Call
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`group p-6 bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${(index + 2) * 100}ms` }}
              >
                <div className={`inline-flex p-3 bg-gradient-to-br ${stat.gradient} rounded-xl mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className={`transition-all duration-1000 delay-500 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 blur-3xl opacity-20"></div>
            <div className="relative p-10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl text-center">
              <blockquote className="text-2xl sm:text-4xl font-bold text-white mb-6 leading-relaxed">
                "I don't just want to make videos for you —
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400"> I want to make your brand unforgettable.</span>"
              </blockquote>
              <p className="text-cyan-400 font-semibold text-xl">— Abhiwak Tiwari</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
