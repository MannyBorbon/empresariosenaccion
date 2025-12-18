import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function PageTransition({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 800);
          return 100;
        }
        return prev + Math.random() * 20;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[10000] flex flex-col items-center justify-center overflow-hidden"
            style={{ background: '#030303' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Ambient background */}
            <div className="absolute inset-0">
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(251,191,36,0.05) 0%, transparent 70%)',
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>

            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-16"
            >
              {/* Logo glow */}
              <motion.div
                className="absolute -inset-8 rounded-3xl"
                style={{
                  background: 'radial-gradient(circle, rgba(251,191,36,0.2) 0%, transparent 70%)',
                }}
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              
              {/* Logo box */}
              <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-amber-400 via-yellow-300 to-amber-500 flex items-center justify-center shadow-2xl shadow-amber-500/20">
                <span className="font-display font-semibold text-4xl text-[#030303]">EA</span>
              </div>
            </motion.div>

            {/* Brand name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-center mb-12"
            >
              <h1 className="text-2xl font-display font-light text-white tracking-[0.4em] mb-2">
                EMPRESARIOS
              </h1>
              <p className="text-[10px] text-amber-400/60 tracking-[0.6em]">
                EN ACCIÓN
              </p>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 200 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="relative"
            >
              <div className="w-48 h-px bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #fbbf24, #f59e0b)',
                    width: `${Math.min(progress, 100)}%`,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              
              {/* Progress text */}
              <motion.p
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] text-white/20 tracking-[0.3em] font-light"
              >
                {Math.min(Math.round(progress), 100)}%
              </motion.p>
            </motion.div>

            {/* Decorative lines */}
            <motion.div
              className="absolute top-1/4 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.02), transparent)' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2, delay: 0.5 }}
            />
            <motion.div
              className="absolute bottom-1/4 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.02), transparent)' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2, delay: 0.7 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page content with reveal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        {children}
      </motion.div>
    </>
  );
}
