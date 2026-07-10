import { useState, useEffect, useRef } from 'react';
import { Star, Quote, ArrowLeft, ArrowRight } from 'lucide-react';
import useIsMobile from './useIsMobile';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Amit Sharma',
      company: 'CodeInTips',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      testimonial:
        'Working with SpWebCrafts was a game-changer. They helped us launch CodeInTips faster than expected, with pixel-perfect design and seamless user experience.',
      project: 'E-learning Platform Development'
    },
    {
      name: 'Deepak Singh',
      company: 'Bharat 24',
      role: 'Managing Editor',
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      testimonial:
        'They built us a blazing-fast news platform that handles thousands of visitors daily. Support has been outstanding.',
      project: 'News Website Development'
    },
    {
      name: 'Neha Kapoor',
      company: 'The Ascent Group',
      role: 'Digital Head',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      testimonial:
        'Professional, organized, and creative — they transformed our ideas into a stunning website that perfectly reflects our brand.',
      project: 'Business Consultancy Website'
    },
    {
      name: 'Kris Paul',
      company: 'Your Majesty Kris',
      role: 'Influencer & Fashion Consultant',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      testimonial:
        'Absolutely loved the look and feel of my site! The team gave me a stylish platform that showcases my work beautifully.',
      project: 'Personal Brand Website'
    },
    {
      name: 'Mayank Dayal',
      company: 'Realthora',
      role: 'CTO',
      image: 'https://images.pexels.com/photos/3775536/pexels-photo-3775536.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      testimonial:
        'We needed a real estate CRM with marketing. SpWebCrafts gave us both. Performance and UI are top-notch!',
      project: 'Real Estate Website + CRM'
    },
    {
      name: 'Priya Verma',
      company: 'NonStop Energy India',
      role: 'Marketing Head',
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      testimonial:
        'Creative minds with marketing strategy! From video shoots to campaign rollout — they handled it all smoothly.',
      project: 'Content & Branding Campaign'
    },
    {
      name: 'Dayal Arora',
      company: 'Doublea India',
      role: 'CEO',
      image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200',
      rating: 5,
      testimonial:
        'SpWebCrafts took care of our complete digital presence. Their strategy calls were insightful and results-focused.',
      project: 'Social Media Marketing'
    }
  ];


  const isMobile = useIsMobile();
  const ITEMS_PER_PAGE = isMobile ? 1 : 3;
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ✅ Group the testimonials into chunks based on screen size
  const groupedTestimonials = [];
  for (let i = 0; i < testimonials.length; i += ITEMS_PER_PAGE) {
    groupedTestimonials.push(testimonials.slice(i, i + ITEMS_PER_PAGE));
  }

  const next = () => {
    setCurrentIndex((prev) =>
      (prev + 1) % Math.ceil(testimonials.length / ITEMS_PER_PAGE)
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.ceil(testimonials.length / ITEMS_PER_PAGE) - 1 : prev - 1
    );
  };

  // Auto-scroll
  useEffect(() => {
    intervalRef.current = setInterval(next, 3000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const slideStyle = {
    transform: `translateX(-${currentIndex * 100}%)`,
    transition: 'transform 0.5s ease-in-out',
  };

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 via-white to-orange-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-semibold text-lg">Testimonials</span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mt-2 mb-6">
            What Our <span className="text-orange-500">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real feedback from real businesses we’ve worked with.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="overflow-hidden relative">
          <div
            className="flex w-full"
            ref={containerRef}
            style={slideStyle}
          >
            {groupedTestimonials.map((group, groupIndex) => (
              <div
                key={groupIndex}
                className="flex flex-none w-full justify-center gap-6"
              >
                {group.map((testimonial, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-6 rounded-3xl shadow-md hover:shadow-xl transition-all duration-500 w-full max-w-sm border border-gray-100 relative"
                  >
                    <div className="absolute -top-4 left-6">
                      <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <Quote className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    <div className="flex items-center gap-1 mb-4 mt-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-orange-500 text-orange-500"
                        />
                      ))}
                    </div>

                    <p className="text-gray-600 mb-4 leading-relaxed text-base line-clamp-5">
                      "{testimonial.testimonial}"
                    </p>

                    <div className="border-t border-gray-100 pt-4">
                      <div className="flex items-center gap-4 mb-3">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-14 h-14 rounded-2xl object-cover"
                        />
                        <div>
                          <div className="font-bold text-gray-900 text-md">{testimonial.name}</div>
                          <div className="text-orange-500 font-semibold text-sm">{testimonial.role}</div>
                          <div className="text-xs text-gray-600">{testimonial.company}</div>
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-xl px-3 py-1 text-sm">
                        <span className="text-gray-600">Project: </span>
                        <span className="text-gray-800 font-medium">{testimonial.project}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Arrows */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2">
            <button
              onClick={prev}
              className="bg-white border border-gray-300 p-3 rounded-full shadow hover:bg-gray-100"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
          </div>
          <div className="absolute top-1/2 right-0 -translate-y-1/2">
            <button
              onClick={next}
              className="bg-white border border-gray-300 p-3 rounded-full shadow hover:bg-gray-100"
            >
              <ArrowRight className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
