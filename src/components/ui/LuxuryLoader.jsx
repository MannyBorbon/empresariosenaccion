import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function LuxuryLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[10000] flex items-center justify-center"
          style={{ background: '#050508' }}
        >
          {/* Ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/[0.03] blur-[100px]" />

          <div className="relative text-center">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mb-12"
            >
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mb-6">
                <span className="font-display font-bold text-3xl text-[#050508]">EA</span>
              </div>
              <h1 className="text-2xl font-display font-light text-white tracking-[0.3em]">
                EMPRESARIOS
              </h1>
              <p className="text-xs text-amber-400/60 tracking-[0.5em] mt-1">
                EN ACCIÓN
              </p>
            </motion.div>

            {/* Progress bar */}
            <div className="w-48 mx-auto">
              <div className="h-px bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-400 to-amber-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white/30 text-xs mt-4 tracking-widest"
              >
                {Math.min(Math.round(progress), 100)}%
              </motion.p>
            </div>
          </div>

          {/* Decorative lines */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.03] to-transparent"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="absolute bottom-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.03] to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
