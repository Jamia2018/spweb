import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="text-3xl font-bold mb-4">
              <span className="text-white">Sp</span>
              <span className="text-orange-500">Web</span>
              <span className="text-white">Crafts</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your trusted partner for digital marketing, web development, and creative solutions
              that drive real business results and sustainable growth.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/spwebcrafts" className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/spwebcrafts_digital_marketing" className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/company/spwebcrafts" className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                SEO Optimization
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Social Media Marketing
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Web Development
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                App Development
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Graphic Design
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                SMO Services
              </a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#about" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                About Us
              </a></li>
              <li><a href="#portfolio" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Portfolio
              </a></li>
              <li><a href="#ourbrand" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Our Brand
              </a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Contact
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Privacy Policy
              </a></li>
              <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                Terms of Service
              </a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-gray-400">info.spwebcrafts@gmail.com</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-gray-400">+91 8595558158</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © 2025 SpWebCrafts. All rights reserved. Crafted with ❤️ for digital success.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;