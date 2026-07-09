import { motion } from 'motion/react';
import { Brain, Sparkles } from 'lucide-react';

interface AIAvatarProps {
  isAnimating?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function AIAvatar({ isAnimating = false, size = 'md' }: AIAvatarProps) {
  const sizes = {
    sm: 'w-16 h-16',
    md: 'w-20 h-20',
    lg: 'w-32 h-32'
  };

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  };

  return (
    <div className="relative">
      <motion.div
        animate={isAnimating ? {
          scale: [1, 1.05, 1],
        } : {}}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={`relative ${sizes[size]} rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-1 shadow-2xl shadow-indigo-500/30`}
      >
        <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
          <Brain className={`${iconSizes[size]} text-indigo-600`} />
        </div>

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 blur-xl"
        />
      </motion.div>

      {isAnimating && (
        <motion.div
          animate={{
            y: [-10, -15, -10],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-2 -right-2"
        >
          <Sparkles className="w-5 h-5 text-amber-400" />
        </motion.div>
      )}
    </div>
  );
}
