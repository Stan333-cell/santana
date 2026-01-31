import { Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TrustBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-gradient-to-r from-midnight/40 via-midnight/30 to-midnight/40 border-y border-white/10 py-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-platinum/10 rounded-lg border border-platinum/20">
              <Shield className="h-6 w-6 text-platinum" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-platinum font-montserrat font-semibold text-lg">
                Public Safety Discount
              </h3>
              <p className="text-off-white/70 text-sm">
                15% off for Police, Fire, Military & Healthcare Workers
              </p>
            </div>
          </div>
          <div className="hidden sm:block h-12 w-px bg-white/20" />
          <button className="px-6 py-2 bg-white/5 backdrop-blur-sm rounded border border-platinum/30 hover:border-platinum/50 hover:bg-white/10 transition-all duration-300">
            <span className="text-platinum font-medium text-sm">Learn More</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
