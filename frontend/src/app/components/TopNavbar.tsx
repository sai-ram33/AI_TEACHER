import { GraduationCap, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

interface TopNavbarProps {
  onProfileClick?: () => void;
  themeMode?: 'light' | 'dark';
  onToggleLeft?: () => void;
  onToggleRight?: () => void;
  showLeft?: boolean;
  showRight?: boolean;
}

export default function TopNavbar({ onProfileClick, themeMode = 'light', onToggleLeft, onToggleRight, showLeft = true, showRight = true }: TopNavbarProps) {
  const isDark = themeMode === 'dark';
  return (
    <div className={`h-16 border-b flex items-center justify-between px-6 ${isDark ? 'border-border backdrop-blur-xl bg-black/35' : 'border-slate-200 bg-white/85 backdrop-blur-xl'}`}>
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleLeft}
          title={showLeft ? 'Hide left sidebar' : 'Show left sidebar'}
          className={`p-2 rounded-md text-sm ${isDark ? 'text-foreground' : 'text-slate-700'} hover:bg-white/5`}
        >
          <ChevronLeft className={`w-5 h-5 ${showLeft ? '' : 'opacity-50'}`} />
        </button>

        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
          <GraduationCap className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-cyan-400 bg-clip-text text-transparent">
          EduMentor AI
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onToggleRight}
          title={showRight ? 'Hide right sidebar' : 'Show right sidebar'}
          className={`p-2 rounded-md text-sm ${isDark ? 'text-foreground' : 'text-slate-700'} hover:bg-white/5`}
        >
          <ChevronRight className={`w-5 h-5 ${showRight ? '' : 'opacity-50'}`} />
        </button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onProfileClick}
          className="p-2.5 rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500 text-white border border-indigo-500/30 transition-all shadow-lg shadow-indigo-500/25"
          title="View Profile"
        >
          <User className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
}
