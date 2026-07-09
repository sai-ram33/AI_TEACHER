import { motion } from 'motion/react';
import { Search, Mic } from 'lucide-react';
import AIAvatar from './AIAvatar';

interface HeroSectionProps {
  onStartChat?: () => void;
}

export default function HeroSection({ onStartChat }: HeroSectionProps) {
  const handleStartChat = () => {
    onStartChat?.();
  };

  return (
    <div className="relative px-8 py-12 overflow-hidden">
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/10 via-cyan-400/8 to-fuchsia-500/10" />

      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <AIAvatar isAnimating={true} size="lg" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-8"
        >
          <h2 className="text-4xl font-bold text-foreground mb-3">
            Hello! I'm your <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">AI Teacher</span>
          </h2>
          <p className="text-lg text-muted-foreground">Ready to help you learn anything, anytime</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full max-w-2xl"
        >
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="What do you want to learn today?"
              onFocus={handleStartChat}
              className="w-full pl-14 pr-14 py-5 rounded-2xl bg-card border-2 border-border text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-lg shadow-black/20"
            />
            <button 
              onClick={handleStartChat}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/30 transition-all">
              <Mic className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex gap-3 mt-6"
        >
            <button className="px-5 py-2 rounded-full bg-card border border-border text-sm text-foreground hover:border-primary/40 hover:bg-accent transition-all shadow-sm">
            English
          </button>
          <button className="px-5 py-2 rounded-full bg-card border border-border text-sm text-foreground hover:border-primary/40 hover:bg-accent transition-all shadow-sm">
            తెలుగు
          </button>
        </motion.div>
      </div>
    </div>
  );
}
