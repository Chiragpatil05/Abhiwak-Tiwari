import { Youtube, Play, Zap } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function YouTube() {
  const { ref, isInView } = useInView();

  const videos = [
    {
      id: 1,
      title: 'Content Strategy for Growth',
      views: '1.2M views',
      gradient: 'from-red-500 to-orange-500'
    },
    {
      id: 2,
      title: 'Storytelling Secrets',
      views: '892K views',
      gradient: 'from-orange-500 to-yellow-500'
    },
    {
      id: 3,
      title: 'Viral Content Framework',
      views: '756K views',
      gradient: 'from-yellow-500 to-pink-500'
    },
  ];

  return (
    <section ref={ref} className="py-32 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/5 to-transparent"></div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-20 transition-all duration-1000 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-full mb-6 backdrop-blur-xl">
            <Youtube className="w-4 h-4 text-red-400 animate-pulse" />
            <span className="text-red-400 text-sm font-medium">Latest Videos</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Join My YouTube
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400">
              Community
            </span>
          </h2>

          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Subscribe for weekly content on growth strategies, storytelling, and building audiences from zero to viral.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {videos.map((video, index) => (
            <div
              key={video.id}
              className={`group transition-all duration-1000 delay-${index * 200} ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            >
              <div className="relative h-64 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-300 hover:scale-105">
                <div className={`absolute inset-0 bg-gradient-to-br ${video.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-4">
                    <div className={`p-4 bg-gradient-to-br ${video.gradient} rounded-full group-hover:scale-110 transition-transform duration-300`}>
                      <Play className="w-8 h-8 text-white fill-white" />
                    </div>
                    <p className="text-white font-semibold text-center px-6">{video.title}</p>
                    <p className="text-xs text-slate-400">{video.views}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`transition-all duration-1000 delay-600 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://www.youtube.com/@PokeChatterAT"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-full font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-red-500/50 hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative flex items-center justify-center gap-2">
                <Youtube className="w-5 h-5" />
                Subscribe on YouTube
                <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
              </span>
            </a>

            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 blur-xl opacity-30"></div>
              <div className="relative px-8 py-4 bg-white/5 border border-white/10 backdrop-blur-xl text-white rounded-full font-semibold text-lg hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-400" />
                <span>100K+ Subscribers</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`mt-16 p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl transition-all duration-1000 delay-700 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-red-400 mb-2">500+</div>
              <div className="text-slate-400">Videos Published</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-400 mb-2">10M+</div>
              <div className="text-slate-400">Total Views</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400 mb-2">100%</div>
              <div className="text-slate-400">Value Focused</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
