import { forwardRef } from 'react';
import { useState } from 'react';
import { ExternalLink, Eye, X } from 'lucide-react';

const Portfolio = forwardRef<HTMLElement>((_, ref) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const categories = ['All', 'Web Development', 'App Development', 'Digital Marketing', 'Graphic Design'];

  const projects = [
    {
      title: 'CodeInTips',
      category: 'Web Development',
      image: '/assets/codeInTips.jpg',
      description: 'Built CodeInTips, an online learning platform for tech skills like Data Science, Web Development, and more',
      client: 'CodeInTips',
      year: '2025',
      link: 'https://codeintips.com/'
    },
    {
      title: 'Bharat 24',
      category: 'Web Development',
      image: '/assets/bharat24.jpg',
      description: 'Developed the Bharat 24 Live news website — fast, responsive, and built for daily content updates.',
      client: 'Bharat 24',
      year: '2025',
      link: 'https://bharat24live.com/'
    },
    {
      title: 'The Ascent Group',
      category: 'Web Development',
      image: '/assets/ascent.jpg',
      description: 'Designed and developed The Ascent Group website — a clean, professional site for a global business growth consultancy.',
      client: 'Ascent Group',
      year: '2025',
      link: 'https://www.theascent-group.com/'
    },
    {
      title: 'Your Majesty Kris',
      category: 'Web Development',
      image: '/assets/travels.jpg',
      description: 'Worked on the design and development of Your Majesty Kris, a stylish personal brand website for fashion and lifestyle.',
      client: 'Your Majesty Kris',
      year: '2025',
      link: 'https://yourmajestykris.com/'
    },
    {
      title: 'Realthora',
      category: 'Web Development',
      image: '/assets/realthora.jpg',
      description: 'We create real estate websites that help you manage leads, properties, and sales in one place.',
      client: 'Realthora',
      year: '2025',
      link: 'Realthora.com'
    },
    {
      title: 'NonStop Energy India',
      category: 'Digital Marketing',
      image: '/assets/nonstopenergy.jpg',
      description: 'We delivered full-service support for Non Stop Energy India: content creation, video shoot, brand awareness campaign, and content strategy.',
      client: 'Nonstop Energy India',
      year: '2025',
      link: 'https://www.instagram.com/nonstop.energy_india'
    },
    {
      title: 'Doublea India',
      category: 'Digital Marketing',
      image: '/assets/doubleaindia.jpg',
      description: 'We crafted content, conducted a video shoot, launched a brand awareness campaign, and developed a strategic content plan for Double A India',
      client: 'Doublea India',
      year: '2025',
      link: 'https://www.instagram.com/doublea.india.official'
    }
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" ref={ref} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        {/* Modal for Image Preview */}
        {previewImage && (
          <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center">
            <div className="relative max-w-4xl w-full p-4">
              <button
                className="absolute top-2 right-2 bg-white rounded-full p-2"
                onClick={() => setPreviewImage(null)}
              >
                <X className="text-black" />
              </button>
              <img src={previewImage} alt="Preview" className="w-full rounded-lg shadow-lg" />
            </div>
          </div>
        )}

        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-lg">Our Portfolio</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
            Our Recent <span className="text-orange-500">Work</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our latest projects and see how we've helped businesses
            achieve their digital marketing goals with innovative solutions.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeFilter === category
                ? 'bg-orange-500 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div key={index} className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex gap-2">
                      {/* 🔸 Eye Button - Image Preview */}
                      <button
                        className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
                        onClick={() => setPreviewImage(project.image)}
                      >
                        <Eye className="w-5 h-5" />
                      </button>

                      {/* 🔸 External Link Button */}
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="absolute top-4 left-4">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">{project.client}</span>
                  <span className="text-sm text-gray-500">{project.year}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 leading-relaxed">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="text-center mt-12">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
            View All Projects
          </button>
        </div> */}
      </div>
    </section>
  );
});

export default Portfolio;
