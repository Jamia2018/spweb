import {
  Search,
  Share2,
  Code,
  Smartphone,
  TrendingUp,
  Megaphone,
  Brush,
  Globe,
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Search,
      title: 'SEO',
      description: 'We boost online visibility with SEO strategies that bring more traffic, leads, and business growth.',
      features: [
        'Website Audit & Technical SEO',
        'Keyword Research & Strategy',
        'On-Page SEO',
        'Off-Page SEO',
        'Local SEO',
        'SEO Content Writing'
      ],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100'
    },
    {
      icon: Megaphone,
      title: 'Paid Ads',
      description: 'We run powerful Facebook and Instagram ads to engage audiences, boost traffic, and maximize conversions.',
      features: [
        'Targeted Ad Campaigns',
        'Creative Ad Design',
        'Ad Copywriting',
        'A/B Testing',
        'Performance Reports'
      ],
      color: 'from-red-500 to-red-600',
      bgColor: 'from-red-50 to-red-100'
    },
    {
      icon: TrendingUp,
      title: 'Social Media Management',
      description: 'We create impactful social media content that builds your brand, boosts visibility, and keeps audiences engaged.',
      features: [
        'Engaging Content',
        'Platform Management',
        'Smart Strategy',
        'Content Calendar',
        'Growth Tracking'
      ],
      color: 'from-indigo-500 to-indigo-600',
      bgColor: 'from-indigo-50 to-indigo-100'
    },
    {
      icon: Share2,
      title: 'Content Creation',
      description: 'We create SEO-friendly, engaging content that builds your brand and converts visitors into loyal customers.',
      features: [
        'Social Media Content',
        'Website Content',
        'Blog Writing',
        'Email & Ad Copy'
      ],
      color: 'from-pink-500 to-pink-600',
      bgColor: 'from-pink-50 to-pink-100'
    },
    {
      icon: Brush,
      title: 'Graphic Design',
      description: 'We design visuals that showcase your brand, catch attention, and leave a memorable impression everywhere.',
      features: [
        'Social Media Creatives',
        'Marketing Materials',
        'Website Graphics'
      ],
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100'
    },
    {
      icon: Globe,
      title: 'Website Design',
      description: 'We build fast, easy-to-use websites on platforms like WordPress, Shopify, and Wix—your choice.',
      features: [
        'WordPress Websites',
        'Shopify Stores',
        'Wix Sites',
        'Mobile-Friendly & SEO-Optimized Designs'
      ],
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'from-yellow-50 to-yellow-100'
    },
    {
      icon: Code,
      title: 'Web Development',
      description: 'Custom websites that are fast, responsive, and optimized for conversions and user experience.',
      features: [
        'Responsive Design',
        'E-commerce',
        'CMS Development',
        'Performance Optimization'
      ],
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100'
    },
    {
      icon: Smartphone,
      title: 'App Development',
      description: 'Native and cross-platform mobile apps that deliver exceptional user experiences.',
      features: [
        'iOS & Android',
        'Cross-Platform',
        'UI/UX Design',
        'App Store Optimization'
      ],
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-lg">Our Services</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
            What We <span className="text-orange-500">Offer</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive digital marketing solutions designed to grow your business
            and maximize your online presence across all channels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
            >
              {/* Icon + Title Row */}
              <div className="flex items-center gap-4 mb-4">
                <div
                  className={`w-14 h-14 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base">
                {service.description}
              </p>

              {/* Feature List */}
              <div className="space-y-3 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start text-gray-700 text-sm sm:text-base">
                    <div
                      className={`w-2 h-2 mt-2 bg-gradient-to-r ${service.color} rounded-full mr-3 flex-shrink-0`}
                    ></div>
                    <span className="leading-snug">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;