
import { Target, Users, Award, Zap, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="mb-6">
              <span className="text-orange-500 font-semibold text-lg">About SpWebCrafts</span>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
                Creative Minds, Real
                <span className="text-orange-500"> Results</span>
              </h2>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              We’re a team of thinkers, creators, and problem-solvers helping businesses build their online presence. Whether it’s a website, a mobile app, or a complete online marketing strategy — we handle it all.
              With years of experience, a passion for quality, and a focus on results, we make sure your brand stands out in the digital space.

            </p>

            <div className="space-y-6 mb-8">
              <h2 className="text-xl font-semibold text-gray-800">Why Clients Work With Us</h2>
              {[
                {
                  title: 'All-in-One Partner',
                  description: 'Everything you need — design, development, and marketing — in one place.',
                },
                {
                  title: 'Skilled & Supportive Team',
                  description: 'A friendly, expert team that’s with you every step of the way.',
                },
                {
                  title: 'Quick & Reliable Delivery',
                  description: 'We deliver on time without compromising quality.',
                },
                {
                  title: 'Clear Updates, No Surprises',
                  description: 'Honest communication and regular progress reports.',
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-orange-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-md font-medium text-gray-800">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
              Learn More About Us
            </button> */}
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl">
                  <Target className="w-12 h-12 text-orange-500 mb-4" />
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Strategic Approach</h4>
                  <p className="text-gray-600">Data-driven strategies tailored to your business goals</p>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
                  <Award className="w-12 h-12 text-blue-500 mb-4" />
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Proven Results</h4>
                  <p className="text-gray-600">Track record of delivering measurable results</p>
                </div>
              </div>

              <div className="space-y-6 mt-12">
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl">
                  <Users className="w-12 h-12 text-purple-500 mb-4" />
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Expert Team</h4>
                  <p className="text-gray-600">Certified professionals with years of experience</p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl">
                  <Zap className="w-12 h-12 text-green-500 mb-4" />
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Fast Delivery</h4>
                  <p className="text-gray-600">Quick turnaround without compromising quality</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -left-4 w-24 h-24 bg-orange-500/10 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-500/10 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;