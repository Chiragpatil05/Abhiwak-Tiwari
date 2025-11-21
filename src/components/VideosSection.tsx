import { Film } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export default function VideosSection() {
  const { ref, isInView } = useInView();

  const videos = [
    {
      id: '1134926254',
      title: 'Featured Project',
      description: 'Showcasing innovative work and creative excellence',
    },
  ];

  return (
    <section ref={ref} className="py-32 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900"></div>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 -right-1/4 w- h-96 bg-blue-500/10 rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6 backdrop-blur-xl">
            <Film className="w-4 h-4 text-blue-400 animate-pulse" />
            <span className="text-blue-400 text-sm font-medium">Video Work</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Creative
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">
              Video Portfolio
            </span>
          </h2>

          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Explore my latest video projects and creative work
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {videos.map((video, index) => (
            <div
              key={video.id}
              className={`transition-all duration-1000 ${
                isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${300 + index * 200}ms` }}
            >
              <div className="relative group h-full">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-500 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>

                <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 h-full flex flex-col">
                  <div className="aspect-video w-full overflow-hidden bg-slate-900">
                    <iframe
                      title="vimeo-player"
                      src="https://player.vimeo.com/video/1134926254?h=f90e74a62e"
                      className="w-full h-full"
                      frameBorder="0"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                      allowFullScreen
                    ></iframe>
                  </div>

                  <div className="p-8 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {video.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed">
                        {video.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 mt-6 pt-6 border-t border-white/10">
                      <div className="h-2 w-2 bg-blue-400 rounded-full"></div>
                      <span className="text-sm text-slate-500">Premium Quality</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className={`transition-all duration-1000 ${
            isInView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`} style={{ transitionDelay: `500ms` }}>
            <div className="relative group h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>

              <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 h-full flex flex-col items-center justify-center p-8">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Film className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">
                    More Videos Coming
                  </h3>

                  <p className="text-slate-400 leading-relaxed mb-6">
                    I'm constantly creating new content and expanding my video portfolio
                  </p>

                  <div className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 cursor-pointer">
                    <span className="text-white font-semibold">Stay Tuned</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
