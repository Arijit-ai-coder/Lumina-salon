import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-serif text-white mb-6">Our Story</h1>
            <div className="w-24 h-1 bg-gold-500 mb-8" />
            
            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p>
                Founded in 2015, Lumina Salon was born from a vision to create a sanctuary where luxury meets artistry. We believe that beauty is not just about appearance, but about the confidence and grace it inspires within.
              </p>
              <p>
                Our team of master stylists and estheticians are handpicked for their exceptional talent and dedication to their craft. With continuous training in the latest techniques and trends from around the world, we ensure that every client receives a bespoke experience tailored to their unique features and lifestyle.
              </p>
              <p>
                We exclusively partner with premium, sustainable beauty brands that share our commitment to excellence and environmental responsibility. At Lumina, every detail of your visit is carefully curated to provide an atmosphere of total relaxation and indulgence.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-3xl font-serif text-gold-500 mb-2">10+</h4>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Years of Excellence</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-gold-500 mb-2">15</h4>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Master Stylists</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&q=80&w=1000" 
                alt="Salon Interior" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-gold-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-8 -right-8 w-48 h-48 bg-purple-900/50 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
