import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-800 pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-serif font-bold text-gold-500 tracking-wider mb-4 block">
              LUMINA
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Experience luxury and elegance at Lumina Salon. Where beauty meets artistry in a serene environment.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-serif text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/services" className="text-gray-400 hover:text-gold-400 text-sm transition-colors">Services</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-gold-400 text-sm transition-colors">Gallery</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-gold-400 text-sm transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-gold-400 text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>123 Luxury Avenue</li>
              <li>Beverly Hills, CA 90210</li>
              <li>+1 (555) 123-4567</li>
              <li>hello@luminasalon.com</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Lumina Salon. All rights reserved.
          </p>
          <Link to="/admin" className="text-gray-500 hover:text-gold-400 text-sm transition-colors">
            Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
