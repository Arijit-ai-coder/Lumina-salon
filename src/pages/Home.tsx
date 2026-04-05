import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link, useOutletContext } from 'react-router-dom';
import { db } from '../utils/db';

export default function Home() {
  const { onBookNow } = useOutletContext<{ onBookNow: () => void }>();
  const services = db.getServices().slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1521590832167-7bfc17484d20?auto=format&fit=crop&q=80&w=2000" 
            alt="Salon Interior" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight"
          >
            Elevate Your <span className="text-gold-500 italic">Beauty</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light"
          >
            Experience unparalleled luxury and artistry at Lumina Salon. 
            Where every detail is tailored to your unique elegance.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button 
              onClick={onBookNow}
              className="bg-gold-500 hover:bg-gold-400 text-dark-900 px-8 py-4 rounded-sm font-medium text-lg transition-colors inline-flex items-center gap-2"
            >
              Book Your Experience <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Signature Services</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative overflow-hidden bg-dark-800 rounded-sm"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-xl font-serif text-white mb-2">{service.title}</h3>
                  <p className="text-gold-400 font-medium mb-4">{service.price}</p>
                  <button onClick={onBookNow} className="text-sm font-medium text-white uppercase tracking-wider hover:text-gold-500 transition-colors w-fit">
                    Book Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="inline-flex items-center gap-2 text-gold-500 hover:text-gold-400 font-medium transition-colors">
              View All Services <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80&w=1000" 
                alt="Salon Experience" 
                className="rounded-sm shadow-2xl"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">The Lumina Experience</h2>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Step into a world of tranquility and refinement. Our master stylists and estheticians are dedicated to enhancing your natural beauty using only the finest luxury products.
              </p>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Every visit is a personalized journey, beginning with a thorough consultation to understand your desires and culminating in a look that perfectly expresses your individuality.
              </p>
              <Link to="/about" className="border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-dark-900 px-8 py-3 rounded-sm font-medium transition-all inline-block">
                Discover Our Story
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
