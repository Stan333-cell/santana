import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(11, 13, 16, 0.4), rgba(11, 13, 16, 0.7)), url('/623530292_17874018024501185_2093752974322465655_n.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-montserrat font-bold text-platinum mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Precision Detailing,
            <br />
            <span className="text-off-white">Delivered to You</span>
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-off-white/80 mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Los Angeles' premier mobile detailing service. Professional-grade results without leaving your driveway.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <button className="group relative px-8 py-4 bg-transparent rounded overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-platinum to-midnight opacity-100 group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-[1px] bg-obsidian rounded" />
              <span className="relative z-10 flex items-center space-x-2 text-platinum font-semibold">
                <span>Book Your Detail</span>
                <ArrowRight size={20} strokeWidth={2} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <button className="px-8 py-4 bg-white/5 backdrop-blur-sm rounded border border-white/20 hover:bg-white/10 hover:border-platinum/50 transition-all duration-300">
              <span className="text-off-white font-medium">View Services</span>
            </button>
          </motion.div>

          <motion.div
            className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-montserrat font-bold text-platinum mb-2">500+</div>
              <div className="text-sm text-off-white/70">Cars Detailed</div>
            </div>
            <div className="text-center border-x border-white/20">
              <div className="text-3xl sm:text-4xl font-montserrat font-bold text-platinum mb-2">100%</div>
              <div className="text-sm text-off-white/70">Mobile Service</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-montserrat font-bold text-platinum mb-2">5★</div>
              <div className="text-sm text-off-white/70">Rated Service</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-obsidian to-transparent z-10" />
    </div>
  );
}
