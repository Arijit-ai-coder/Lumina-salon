import { motion } from 'motion/react';
import { useOutletContext } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const { onBookNow } = useOutletContext<{ onBookNow: () => void }>();
  return (
    <div className="min-h-screen pt-32 pb-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif text-white mb-4"
          >
            Contact Us
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-gold-500 mx-auto" 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-serif text-white mb-8">Get in Touch</h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-dark-800 rounded-full flex items-center justify-center text-gold-500 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">Location</h3>
                  <p className="text-gray-400">123 Luxury Avenue<br />Beverly Hills, CA 90210</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-dark-800 rounded-full flex items-center justify-center text-gold-500 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">Phone</h3>
                  <p className="text-gray-400">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-dark-800 rounded-full flex items-center justify-center text-gold-500 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">Email</h3>
                  <p className="text-gray-400">hello@luminasalon.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-dark-800 rounded-full flex items-center justify-center text-gold-500 shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">Hours</h3>
                  <ul className="text-gray-400 space-y-1">
                    <li>Mon - Fri: 9:00 AM - 8:00 PM</li>
                    <li>Saturday: 9:00 AM - 6:00 PM</li>
                    <li>Sunday: Closed</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <button 
                onClick={onBookNow}
                className="bg-gold-500 hover:bg-gold-400 text-dark-900 px-8 py-4 rounded-sm font-medium transition-colors w-full sm:w-auto"
              >
                Book an Appointment
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-full min-h-[400px] bg-dark-800 rounded-sm overflow-hidden"
          >
            {/* Placeholder for a map */}
            <div className="w-full h-full flex items-center justify-center bg-dark-800 border border-gray-800">
              <p className="text-gray-500 flex flex-col items-center gap-2">
                <MapPin size={32} className="text-gold-500" />
                Interactive Map View
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
