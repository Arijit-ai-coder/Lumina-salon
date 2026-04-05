import { motion } from 'motion/react';
import { useOutletContext } from 'react-router-dom';
import { db } from '../utils/db';

export default function Services() {
  const { onBookNow } = useOutletContext<{ onBookNow: () => void }>();
  const services = db.getServices();

  return (
    <div className="min-h-screen pt-32 pb-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif text-white mb-4"
          >
            Our Services
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-24 h-1 bg-gold-500 mx-auto mb-6" 
          />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Discover our comprehensive range of luxury beauty treatments, each designed to elevate your natural elegance.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-dark-800 border border-gray-800 rounded-sm overflow-hidden group hover:border-gold-500/50 transition-colors"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-serif text-white">{service.title}</h3>
                  <span className="text-gold-500 font-medium">{service.price}</span>
                </div>
                <p className="text-gray-400 text-sm mb-6 line-clamp-3">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">{service.duration}</span>
                  <button 
                    onClick={onBookNow}
                    className="text-sm font-medium text-white hover:text-gold-500 transition-colors"
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
