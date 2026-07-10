import { ArrowRight, Eye } from 'lucide-react';
interface HeroSectionProps {
  onStartProjectClick: () => void;
  onSeeWorkClick: () => void;
}

const Hero: React.FC<HeroSectionProps> = ({ onStartProjectClick, onSeeWorkClick }) => {

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 mb-20">
              {/* <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div> */}
              {/* <span className="text-white/80">Rated 5.0 by 500+ clients</span> */}
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Digital Growth
              <span className="block text-orange-500">
                Starts Here.
              </span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-lg">
              From idea to launch — we build, market, and scale digital solutions that drive real business results. Get more traffic, leads, and sales through smart digital marketing, beautiful websites, and creative designs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button onClick={onStartProjectClick} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </button>

              <button onClick={onSeeWorkClick} className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2">
                <Eye className="w-5 h-5" />
                See Our Work
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8">
              {[
                { number: '50+', label: 'Happy Clients' },
                { number: '100+', label: 'Projects Completed' },
                { number: '2+', label: 'Years Experience' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-gray-300 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">Sp</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">SpWebCrafts</h3>
                  <p className="text-gray-300">Your Digital Success Partner</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between text-white">
                    <span>Project Success Rate</span>
                    <span className="font-bold">98%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full w-[98%]"></div>
                  </div>

                  <div className="flex items-center justify-between text-white">
                    <span>Client Satisfaction</span>
                    <span className="font-bold">100%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full w-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;