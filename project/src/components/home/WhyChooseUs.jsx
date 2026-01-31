import { motion } from 'framer-motion';
import { Droplet, Target, MapPin } from 'lucide-react';

export default function WhyChooseUs() {
  const pillars = [
    {
      icon: Droplet,
      title: 'Self-Sufficient Service',
      description: 'We bring our own water and power supply. No need for you to provide anything. Complete mobile independence.',
    },
    {
      icon: Target,
      title: 'Precision Detailing',
      description: 'Meticulous attention to every surface, curve, and finish. Professional-grade products and techniques for showroom results.',
    },
    {
      icon: MapPin,
      title: 'Mobile Convenience',
      description: 'We come to your location anywhere in Los Angeles. Your driveway, office, or wherever your vehicle is parked.',
    },
  ];

  return (
    <section className="py-20 bg-obsidian">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-montserrat font-bold text-platinum mb-4">
            Why Choose Santana's
          </h2>
          <p className="text-off-white/70 text-lg max-w-2xl mx-auto">
            Professional mobile detailing designed around your schedule and location
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative p-8 bg-gradient-to-b from-midnight/20 to-transparent rounded-lg border border-white/10 hover:border-platinum/30 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-platinum/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg" />

              <div className="relative z-10">
                <div className="mb-6 inline-block p-4 bg-platinum/10 rounded-lg border border-platinum/20 group-hover:border-platinum/40 transition-colors duration-300">
                  <pillar.icon className="h-8 w-8 text-platinum" strokeWidth={1.5} />
                </div>

                <h3 className="text-2xl font-montserrat font-semibold text-platinum mb-4 group-hover:text-off-white transition-colors duration-300">
                  {pillar.title}
                </h3>

                <p className="text-off-white/70 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-platinum to-midnight opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
