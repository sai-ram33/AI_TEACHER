import { motion } from 'motion/react';
import { Mic } from 'lucide-react';
import { useState } from 'react';

export default function FloatingMicButton() {
  const [isActive, setIsActive] = useState(false);

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setIsActive(!isActive)}
      className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shadow-2xl shadow-indigo-500/30 flex items-center justify-center group"
    >
      <motion.div
        animate={isActive ? {
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        } : {}}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-500/30 blur-xl"
      />

      <Mic className={`w-7 h-7 text-white relative z-10 ${isActive ? 'animate-pulse' : ''}`} />

      {isActive && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-14 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-900 text-sm whitespace-nowrap shadow-lg"
        >
          Listening...
        </motion.div>
      )}
    </motion.button>
  );
}
